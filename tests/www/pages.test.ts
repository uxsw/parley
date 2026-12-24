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
