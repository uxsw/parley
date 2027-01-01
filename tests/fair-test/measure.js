// Measures the screens made for the fair test. See README.md for what each number means and why.
// Usage: node tests/fair-test/measure.js [folder]   (the folder defaults to tests/fair-test/runs)

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { chromium } from 'playwright';
import * as sass from 'sass';

const here = import.meta.dirname;
const root = path.resolve(here, '../..');
const runs = path.resolve(process.argv[2] ?? path.join(here, 'runs'));
const axe = readFileSync(path.join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
// Built fresh, because dist/ can be out of date.
const parley = sass.compile(path.join(root, 'src/styles/parley.scss')).css;

async function bundle(dir) {
  const result = await build({
    stdin: {
      contents: `import { createRoot } from 'react-dom/client';
        import Screen from './Screen';
        createRoot(document.getElementById('root')).render(<Screen />);`,
      loader: 'tsx',
      resolveDir: dir,
    },
    bundle: true,
    write: false,
    outdir: 'out',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env': '{}' },
    alias: { parley: path.join(root, 'src/index.ts') },
    nodePaths: [path.join(root, 'node_modules')],
    logLevel: 'silent',
  });
  const text = (ext) => result.outputFiles.find((f) => f.path.endsWith(ext))?.text ?? '';
  return { js: text('.js'), css: text('.css') };
}

const axeProblems = (page) =>
  page.evaluate(async () => {
    const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
    const { violations } = await window.axe.run(document, { runOnly: tags });
    return violations.map(({ id, nodes }) => ({ id, places: nodes.length }));
  });

/** The looks a screen uses, read from what the browser draws. */
const looks = (page) =>
  page.evaluate(() => {
    const found = {
      textSizes: new Set(),
      textColours: new Set(),
      corners: new Set(),
      buttons: new Set(),
    };
    for (const el of document.querySelectorAll('#root *')) {
      if (!el.checkVisibility()) continue;
      const s = getComputedStyle(el);
      if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
        found.textSizes.add(s.fontSize);
        found.textColours.add(s.color);
      }
      if (s.borderRadius !== '0px') found.corners.add(s.borderRadius);
      if (el.matches('button') && el.textContent.trim())
        found.buttons.add(
          [s.backgroundColor, s.color, s.borderRadius, s.borderColor, s.fontSize, s.height].join(
            ' ',
          ),
        );
    }
    return Object.fromEntries(Object.entries(found).map(([k, v]) => [k, [...v]]));
  });

/** Tab through the page, and count the stops that look the same focused and not. */
async function keyboard(page) {
  const look = () =>
    page.evaluate(() => {
      const el = window.__stop;
      // The ring can be on the control, its label or the box around it.
      return [
        el,
        el.labels?.[0],
        el.nextElementSibling,
        el.parentElement,
        el.parentElement?.parentElement,
      ]
        .filter(Boolean)
        .map((e) => {
          const read = (pseudo) => {
            const s = getComputedStyle(e, pseudo);
            return [
              s.outlineStyle,
              s.outlineWidth,
              s.outlineColor,
              s.boxShadow,
              s.borderColor,
              s.backgroundColor,
              s.textDecoration,
            ].join();
          };
          return [read(), read('::before'), read('::after')].join();
        })
        .join('|');
    });
  let stops = 0;
  let unseen = 0;
  for (let press = 0; press < 120; press++) {
    await page.keyboard.press('Tab');
    const landed = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return 'end';
      // A date field takes several presses to get through, and is still one stop.
      if (el === window.__stop) return 'same';
      if (el.dataset.seen) return 'end';
      el.dataset.seen = 'yes';
      window.__stop = el;
      return 'new';
    });
    if (landed === 'end') break;
    if (landed === 'same') continue;
    stops++;
    await page.waitForTimeout(60);
    const focused = await look();
    await page.evaluate(() => window.__stop.blur());
    await page.waitForTimeout(60);
    if (focused === (await look())) unseen++;
    await page.evaluate(() => window.__stop.focus());
  }
  return { stops, unseen };
}

async function measure(browser, way, name) {
  const dir = path.join(runs, way, name);
  const result = { way, name, works: false, errors: [] };
  if (!existsSync(path.join(dir, 'Screen.tsx')))
    return { ...result, errors: ['no screen was made'] };
  // No network: a screen was told not to need it, and it's code nobody has read.
  const styles = path.join(dir, 'Screen.css');
  result.cssLines = existsSync(styles) ? readFileSync(styles, 'utf8').trim().split('\n').length : 0;
  const context = await browser.newContext({ offline: true, reducedMotion: 'reduce' });
  try {
    const { js, css } = await bundle(dir);
    const page = await context.newPage();
    page.on('pageerror', (e) => result.errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error' && !/ERR_INTERNET_DISCONNECTED|ERR_FILE_NOT_FOUND/.test(m.text()))
        result.errors.push(m.text());
    });
    const open = async (width) => {
      await page.setViewportSize({ width, height: 900 });
      await page.setContent(
        '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>Harbour</title></head><body><div id="root"></div></body></html>',
      );
      if (way === 'with') await page.addStyleTag({ content: parley });
      if (css) await page.addStyleTag({ content: css });
      await page.addScriptTag({ content: js });
      await page.addScriptTag({ content: axe });
      await page.waitForTimeout(250);
    };
    await open(1280);
    result.axeWide = await axeProblems(page);
    result.looks = await looks(page);
    await page.screenshot({ path: path.join(dir, 'wide.png'), fullPage: true });
    result.keyboard = await keyboard(page);
    await open(375);
    result.axeNarrow = await axeProblems(page);
    await page.screenshot({ path: path.join(dir, 'narrow.png'), fullPage: true });
    await open(320);
    result.scrollsSideways = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    const drawn = await page.evaluate(
      () => document.querySelector('#root').innerText.trim().length,
    );
    if (!drawn) result.errors.push('the screen is empty');
    result.works = result.errors.length === 0;
  } catch (e) {
    result.errors.push(String(e.message).slice(0, 300));
  } finally {
    await context.close();
  }
  return result;
}

const jobs = ['with', 'without'].flatMap((way) =>
  existsSync(path.join(runs, way))
    ? readdirSync(path.join(runs, way))
        .filter((n) => !n.startsWith('.'))
        .map((name) => [way, name])
    : [],
);
const browser = await chromium.launch();
const results = [];
const queue = [...jobs];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job; (job = queue.shift());) results.push(await measure(browser, ...job));
  }),
);
await browser.close();

const kinds = ['textSizes', 'textColours', 'corners', 'buttons'];
const summary = Object.fromEntries(
  ['with', 'without'].map((way) => {
    const mine = results.filter((r) => r.way === way);
    const places = (r) => [...(r.axeWide ?? []), ...(r.axeNarrow ?? [])];
    return [
      way,
      {
        screens: mine.length,
        working: mine.filter((r) => r.works).length,
        withAccessibilityProblems: mine.filter((r) => places(r).length).length,
        accessibilityRulesBroken: [...new Set(mine.flatMap((r) => places(r).map((v) => v.id)))],
        keyboardStops: mine.reduce((sum, r) => sum + (r.keyboard?.stops ?? 0), 0),
        keyboardStopsYouCannotSee: mine.reduce((sum, r) => sum + (r.keyboard?.unseen ?? 0), 0),
        cssLines: mine.reduce((sum, r) => sum + (r.cssLines ?? 0), 0),
        scrollSideways: mine.filter((r) => r.scrollsSideways).length,
        ...Object.fromEntries(
          kinds.map((k) => [k, new Set(mine.flatMap((r) => r.looks?.[k] ?? [])).size]),
        ),
      },
    ];
  }),
);
results.sort((a, b) => `${a.way}/${a.name}`.localeCompare(`${b.way}/${b.name}`));
writeFileSync(
  path.join(path.dirname(runs), 'results.json'),
  JSON.stringify({ summary, results }, null, 2) + '\n',
);
console.log(JSON.stringify(summary, null, 2));
for (const r of results.filter((r) => r.errors.length))
  console.log(`${r.way}/${r.name}: ${r.errors[0]}`);
