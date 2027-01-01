import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createRequire } from 'node:module';
import path from 'node:path';
import type { AxeResults } from 'axe-core';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

// Opens every page of the built website, at desktop and phone sizes.

const DIST = path.resolve('www/dist');
// Addresses on the same domain that the website doesn't build: Storybook and the search page.
const ELSEWHERE = ['/storybook/', '/search'];
const UNLISTED = ['/text/'];

const pages = readdirSync(DIST, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.html'))
  .map((file) => `/${file.replace(/index\.html$/, '')}`)
  .sort();

/** The built file an address serves, or undefined if there isn't one. */
const fileFor = (pathname: string) => {
  let file = path.join(DIST, decodeURIComponent(pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  return existsSync(file) ? file : undefined;
};

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

let server: Server;
let browser: Browser;
let origin: string;

beforeAll(async () => {
  server = createServer((req, res) => {
    const file = fileFor(new URL(req.url ?? '/', 'http://localhost').pathname);
    if (!file) return res.writeHead(404).end();
    res.writeHead(200, {
      'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    });
    res.end(readFileSync(file));
  });
  await new Promise<void>((resolve) => server.listen(0, 'localhost', resolve));
  origin = `http://localhost:${(server.address() as AddressInfo).port}`;
  browser = await chromium.launch({
    executablePath: process.env.PW_CHROMIUM_PATH || undefined,
  });
});

afterAll(async () => {
  await browser?.close();
  server?.close();
});

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

it('has a home page', () => expect(pages).toContain('/'));

describe.each(pages)('%s', (address) => {
  it.each([
    ['desktop', 1280, 800],
    ['phone', 360, 740],
    ['desktop zoomed to 200%', 640, 400],
    ['desktop zoomed to 400%', 320, 256],
  ])('is accessible, fits and has no errors on a %s', async (_, width, height) => {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto(origin + address, { waitUntil: 'networkidle' });

    await page.addScriptTag({ path: axe });
    const { violations } = await page.evaluate(() =>
      (window as unknown as { axe: { run(): Promise<AxeResults> } }).axe.run(),
    );
    expect(
      violations.map((v) => `${v.id}: ${v.nodes.map((node) => node.target).join(', ')}`),
    ).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, 'scrolls sideways').toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
    await page.close();
  });

  it('can be followed with the Tab key, in order, and shows where you are', async () => {
    // Without smooth scrolling, so each stop is measured where it ends up.
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    });
    await page.goto(origin + address, { waitUntil: 'networkidle' });
    const problems: string[] = [];
    let stops = 0;
    for (; stops < 300; stops++) {
      await page.keyboard.press('Tab');
      const stop = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        const win = window as unknown as { last?: Element };
        if (!el || el === document.body) return null;
        // A wrapper Astro adds isn't a place in the page, so compare with where focus was before.
        const backwards =
          win.last && !(win.last.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
        const first = !win.last;
        win.last = el;
        el.setAttribute('data-reached', '');
        // The ring can be drawn on a pseudo-element, or on the box around a control.
        const ringed = [el, el.parentElement, el.closest('label, .pl-card'), el.nextElementSibling]
          .filter((e): e is Element => Boolean(e))
          .some((e) =>
            [undefined, '::before', '::after'].some((pseudo) => {
              const { outlineStyle, outlineWidth } = getComputedStyle(e, pseudo);
              return outlineStyle !== 'none' && parseFloat(outlineWidth) >= 2;
            }),
          );
        // PromptField's is a shadow around the whole field, which it only has while it's focused.
        const prompt = el.closest('.pl-prompt-field');
        const glowing = Boolean(prompt) && getComputedStyle(prompt!).boxShadow !== 'none';
        const { top, bottom } = el.getBoundingClientRect();
        return {
          name: `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}"`,
          backwards: Boolean(backwards) && !first,
          ringed: ringed || glowing,
          onScreen: bottom > 0 && top < window.innerHeight,
        };
      });
      if (!stop) break;
      if (stop.backwards) problems.push(`${stop.name} is out of order`);
      if (!stop.ringed) problems.push(`${stop.name} has no focus ring`);
      if (!stop.onScreen) problems.push(`${stop.name} is off the screen`);
      if (stop.backwards) break;
    }
    // Tabs that aren't selected are left out on purpose: the arrow keys move between them.
    const skipped = await page.$$eval('a[href], button, summary, input, select, textarea', (all) =>
      all
        .filter((el) => (el as HTMLElement).tabIndex >= 0 && !el.matches(':disabled'))
        .filter((el) => !(el instanceof HTMLInputElement && el.type === 'radio'))
        .filter((el) => el.checkVisibility({ visibilityProperty: true }))
        .filter((el) => !el.hasAttribute('data-reached'))
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(skipped, 'the Tab key skips these').toEqual([]);
    expect(problems).toEqual([]);
    expect(stops).toBeGreaterThan(5);
    await page.close();
  });

  it('links only to things that exist', async () => {
    const page = await browser.newPage();
    await page.goto(origin + address);
    const links = await page.$$eval('a[href]', (all) =>
      all.map((a) => (a as HTMLAnchorElement).href),
    );
    const broken = links.filter((href) => {
      const url = new URL(href);
      if (url.origin !== origin) return false; // Other websites aren't checked: they come and go.
      if (ELSEWHERE.includes(url.pathname)) return false;
      const file = fileFor(url.pathname);
      if (!file) return true;
      const id = decodeURIComponent(url.hash.slice(1));
      return id !== '' && !readFileSync(file, 'utf8').includes(`id="${id}"`);
    });
    expect(broken).toEqual([]);
    await page.close();
  });

  it('has a title and description, and is only unlisted if it should be', async () => {
    const page = await browser.newPage();
    await page.goto(origin + address);
    expect(await page.title()).not.toBe('');
    expect(await page.getAttribute('meta[name=description]', 'content')).toBeTruthy();
    expect(await page.locator('meta[name=robots][content=noindex]').count()).toBe(
      UNLISTED.includes(address) ? 1 : 0,
    );
    await page.close();
  });
});

// Parts every page shares, so one page is enough. Real key presses, not simulated ones.
describe('the frame', () => {
  const open = async (width: number, height: number) => {
    // Reduced motion, so nothing is measured while it's still moving.
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.goto(`${origin}/`);
    return page;
  };

  it('starts with a link that skips to the content', async () => {
    const page = await open(1280, 800);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    expect(await skip.evaluate((link) => link === document.activeElement)).toBe(true);
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('content');
    await page.close();
  });

  it('shows its links in a row on a wide screen, with no menu button', async () => {
    const page = await open(1280, 800);
    const nav = page.getByRole('navigation', { name: 'Main' });
    expect(await nav.getByRole('link', { name: 'GitHub' }).isVisible()).toBe(true);
    expect(await page.getByRole('button', { name: 'Menu' }).count()).toBe(0);
    await page.close();
  });

  it('opens and closes its menu by keyboard on a narrow screen', async () => {
    const page = await open(360, 740);
    const button = page.getByRole('button', { name: 'Menu' });
    const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link').first();
    expect(await link.count()).toBe(0);

    await button.focus();
    await page.keyboard.press('Enter');
    expect(await link.isVisible()).toBe(true);
    await page.keyboard.press('Tab');
    expect(await link.evaluate((item) => item === document.activeElement)).toBe(true);

    await page.keyboard.press('Escape');
    expect(await link.count()).toBe(0);
    expect(await button.evaluate((item) => item === document.activeElement)).toBe(true);
    await page.close();
  });

  it('closes its menu after a link to part of the same page', async () => {
    const page = await open(360, 740);
    await page.getByRole('button', { name: 'Menu' }).click();
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'Look inside' }).click();
    expect(await nav.getByRole('link').count()).toBe(0);
    expect(new URL(page.url()).hash).toBe('#start');
    await page.close();
  });

  it('keeps an open menu clear of the logo when a phone is turned', async () => {
    const page = await open(390, 844);
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.setViewportSize({ width: 844, height: 390 });
    const header = await page.locator('.pl-header').boundingBox();
    const list = await page.locator('.pl-main-nav__panel').boundingBox();
    expect(list!.y).toBeGreaterThanOrEqual(header!.y + header!.height - 1);
    await page.close();
  });
});

describe('the wall of components', () => {
  const open = async (reducedMotion: 'reduce' | 'no-preference') => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion });
    await page.goto(`${origin}/`);
    return page;
  };

  it('sits beside the title on an upright tablet, and leaves room for what comes next', async () => {
    const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
    await page.goto(`${origin}/`);
    const title = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
    const wall = (await page.locator('.site-wall').boundingBox())!;
    expect(wall.x).toBeGreaterThanOrEqual(title.x + title.width);
    expect(wall.y + wall.height).toBeLessThan(1024 * 0.75);
    await page.close();
  });

  it('can be paused, and stays still', async () => {
    const page = await open('no-preference');
    await page.getByRole('button', { name: 'Pause animation' }).click();
    await page.getByRole('button', { name: 'Play animation' }).waitFor();
    await page.waitForTimeout(700); // The parrot's eye finishes following the pointer.
    const wall = page.locator('#wall');
    const before = await wall.screenshot();
    await page.waitForTimeout(1500);
    expect(before.equals(await wall.screenshot())).toBe(true);
    await page.close();
  });

  it('starts still for people who ask for less motion', async () => {
    const page = await open('reduce');
    expect(await page.getByRole('button', { name: 'Play animation' }).isVisible()).toBe(true);
    await page.close();
  });
});

describe('the inspection report', () => {
  const open = async (width: number, height: number) => {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.goto(`${origin}/inspection/`);
    return page;
  };

  it('has a square for every point in the total', async () => {
    const page = await open(1280, 800);
    const total = await page.locator('.site-scorecard__total strong').textContent();
    expect(await page.locator('.site-scorecard__points i').count()).toBe(100);
    expect(await page.locator('.site-scorecard__point--scored').count()).toBe(Number(total));
    await page.close();
  });

  it('prints every station open', async () => {
    // With motion allowed, because closed stations are given no height so that they can slide.
    const page = await browser.newPage({ reducedMotion: 'no-preference' });
    await page.goto(`${origin}/inspection/`);
    await page.emulateMedia({ media: 'print' });
    const heights = await page
      .locator('.site-stations__findings')
      .evaluateAll((all) => all.map((findings) => findings.closest('details')!.offsetHeight));
    expect(heights).toHaveLength(10);
    expect(Math.min(...heights)).toBeGreaterThan(150);
    await page.close();
  });

  it('opens a station by keyboard', async () => {
    const page = await open(1280, 800);
    const station = page.locator('.site-stations details').first();
    await station.locator('summary').focus();
    await page.keyboard.press('Enter');
    expect(await station.getByRole('heading', { name: 'What needs work' }).isVisible()).toBe(true);
    await page.close();
  });

  it.each([
    ['desktop', 1280, 800],
    ['phone', 320, 640],
  ])('opens every station at once, and is still accessible and fits on a %s', async (_, w, h) => {
    const page = await open(w, h);
    // The button works once React has started on the page.
    await page.locator('astro-island:not([ssr]) .site-stations').waitFor();
    await page.getByRole('button', { name: 'Open all' }).click();
    await page.getByRole('button', { name: 'Close all' }).waitFor();
    expect(await page.locator('.site-stations details:not([open])').count()).toBe(0);
    await page.addScriptTag({ path: axe });
    const violations = await page.evaluate(async () => {
      const { axe } = window as unknown as { axe: { run(): Promise<AxeResults> } };
      return (await axe.run()).violations.map((v) => v.id);
    });
    expect(violations).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    ).toBeLessThanOrEqual(0);
    await page.close();
  });
});
