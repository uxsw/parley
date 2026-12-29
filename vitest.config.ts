import { readdirSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

// Every story runs as a test in a real browser: it must render, pass its play function
// (interaction test), and have no accessibility violations (axe, via @storybook/addon-a11y).
// The whole set runs once per theme and surface, like the toolbars in Storybook.
// More info: https://storybook.js.org/docs/writing-tests/integrations/vitest-addon

const SURFACES = ['default', 'subtle', 'inverse', 'brand'];
const THEMES = [
  'default',
  ...readdirSync('tokens/themes', { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name),
];
const RUNS = THEMES.flatMap((theme) => SURFACES.map((surface) => ({ theme, surface })));

// Design proposals (stories tagged 'proposal') are left out of `npm test`, so they never block a
// merge. `npm run test:proposals` sets PL_PROPOSALS and runs them on their own, as a report.
const PROPOSALS = Boolean(process.env.PL_PROPOSALS);

// A function, because Vitest changes the object it's given: projects can't share one.
const browser = () => ({
  enabled: true,
  headless: true,
  // PW_CHROMIUM_PATH lets you point at an existing Chromium instead of downloading one.
  provider: playwright({
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  }),
  instances: [{ browser: 'chromium' as const }],
});

// Keyboard behaviour, tested with real key presses. Once is enough: surfaces don't change it.
const keyboard = {
  plugins: [react()],
  test: { name: 'keyboard', include: ['tests/keyboard/**/*.test.tsx'], browser: browser() },
};

// The 404 page's parrot. Plain functions, so no browser is needed.
const site = { test: { name: 'site', include: ['tests/site/**/*.test.ts'] } };

// The search page, in a browser with a stand-in for the server, so no test asks the real AI.
const sitePages = {
  plugins: [react()],
  test: { name: 'site-pages', include: ['tests/site/**/*.test.tsx'], browser: browser() },
};

// The MCP server and its search, tested through a real MCP client. No browser needed either.
const mcp = { test: { name: 'mcp', include: ['tests/mcp/**/*.test.js'] } };

const project = (kind: 'storybook' | 'proposals', theme: string, surface: string) => ({
  extends: true as const,
  plugins: [
    storybookTest({
      configDir: path.join(import.meta.dirname, '.storybook'),
      tags: kind === 'proposals' ? { include: ['proposal'] } : { exclude: ['proposal'] },
    }),
  ],
  define: {
    'import.meta.env.VITE_PL_THEME': JSON.stringify(theme),
    'import.meta.env.VITE_PL_SURFACE': JSON.stringify(surface),
  },
  test: {
    name: `${kind}:${theme}:${surface}`,
    browser: browser(),
  },
});

export default defineConfig({
  test: {
    projects: [
      keyboard,
      site,
      sitePages,
      mcp,
      ...RUNS.flatMap(({ theme, surface }) => [
        project('storybook', theme, surface),
        ...(PROPOSALS ? [project('proposals', theme, surface)] : []),
      ]),
    ],
  },
});
