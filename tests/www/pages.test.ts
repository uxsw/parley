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
const BASE = '/next';
// Addresses on the same domain that the website doesn't build: Storybook and the search page.
const ELSEWHERE = ['/', '/search'];

const pages = readdirSync(DIST, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.html'))
  .map((file) => `${BASE}/${file.replace(/index\.html$/, '')}`)
  .sort();

/** The built file an address serves, or undefined if there isn't one. */
const fileFor = (pathname: string) => {
  if (pathname !== BASE && !pathname.startsWith(`${BASE}/`)) return undefined;
  let file = path.join(DIST, decodeURIComponent(pathname.slice(BASE.length)));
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

it('has a home page', () => expect(pages).toContain(`${BASE}/`));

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

  it('has a title and description, and is unlisted', async () => {
    const page = await browser.newPage();
    await page.goto(origin + address);
    expect(await page.title()).not.toBe('');
    expect(await page.getAttribute('meta[name=description]', 'content')).toBeTruthy();
    // Delete this line when the site moves to the main address.
    expect(await page.getAttribute('meta[name=robots]', 'content')).toBe('noindex');
    await page.close();
  });
});

// Parts every page shares, so one page is enough. Real key presses, not simulated ones.
describe('the frame', () => {
  const open = async (width: number, height: number) => {
    // Reduced motion, so nothing is measured while it's still moving.
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.goto(`${origin}${BASE}/`);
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
    await nav.getByRole('link', { name: 'Get started' }).click();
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
    await page.goto(`${origin}${BASE}/`);
    return page;
  };

  it('sits beside the title on an upright tablet, and leaves room for what comes next', async () => {
    const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
    await page.goto(`${origin}${BASE}/`);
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
