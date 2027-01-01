import { chromium, type Browser } from 'playwright';
import { build } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CSS_TARGET } from '../../scripts/css-target.js';

// The other tests use Parley's CSS as it's written. Websites get it after a build has shortened it, which can change
// what it does: it once faded the start of every scrolling table. So this builds the CSS as the website does.

let browser: Browser;
let css: string;

beforeAll(async () => {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    build: {
      write: false,
      cssTarget: CSS_TARGET,
      rollupOptions: { input: 'src/styles/parley.scss' },
    },
  });
  const { output } = (Array.isArray(result) ? result[0] : result) as {
    output: { fileName: string; source?: string | Uint8Array }[];
  };
  css = String(output.find(({ fileName }) => fileName.endsWith('.css'))!.source);
  browser = await chromium.launch({
    executablePath: process.env.PW_CHROMIUM_PATH || undefined,
  });
});
afterAll(() => browser?.close());

describe.each([
  ['Table', 'table', '<div class="pl-table" id="box">'],
  ['Tabs', 'tabs', '<div class="pl-tabs"><div class="pl-tabs__list" role="tablist" id="box">'],
])('%s, when it scrolls', (_, name, box) => {
  /** How far each edge fades, with the box scrolled part of the way along: 0 is the start, 1 is the end. */
  const fades = async (along: number, width = 2000, dir = 'ltr') => {
    const page = await browser.newPage({ viewport: { width: 320, height: 400 } });
    await page.setContent(
      `<!doctype html><html dir="${dir}"><style>${css}</style>${box}<div style="flex:none;inline-size:${width}px;block-size:40px"></div>`,
    );
    const found = await page.evaluate(
      async ({ along, name }) => {
        const el = document.getElementById('box')!;
        const sign = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
        el.scrollTo({
          left: sign * along * (el.scrollWidth - el.clientWidth),
          behavior: 'instant',
        });
        // Scrolling moves the fade on the next frame.
        for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
        const style = getComputedStyle(el);
        const value = (part: string) => style.getPropertyValue(`--_${name}-fade-${part}`).trim();
        return { start: value('start'), end: value('end'), to: value('to') };
      },
      { along, name },
    );
    await page.close();
    return found;
  };
  const none = '0px';

  it('fades only the end before anyone scrolls', async () => {
    const { start, end } = await fades(0);
    expect(start).toBe(none);
    expect(end).not.toBe(none);
  });

  it('fades both edges part of the way along', async () => {
    const { start, end } = await fades(0.5);
    expect(start).not.toBe(none);
    expect(end).toBe(start);
  });

  it('fades only the start once it reaches the end', async () => {
    const { start, end } = await fades(1);
    expect(start).not.toBe(none);
    expect(end).toBe(none);
  });

  it('fades neither edge when everything fits', async () => {
    expect(await fades(0, 100)).toMatchObject({ start: none, end: none });
  });

  it('swaps its edges on a right-to-left page', async () => {
    expect((await fades(0)).to).toBe('right');
    expect((await fades(0, 2000, 'rtl')).to).toBe('left');
  });
});
