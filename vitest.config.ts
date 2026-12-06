import { readdirSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vitest/config';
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
    browser: {
      enabled: true,
      headless: true,
      // PW_CHROMIUM_PATH lets you point at an existing Chromium instead of downloading one.
      provider: playwright({
        launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
      }),
      instances: [{ browser: 'chromium' as const }],
    },
  },
});

export default defineConfig({
  test: {
    projects: RUNS.flatMap(({ theme, surface }) => [
      project('storybook', theme, surface),
      ...(PROPOSALS ? [project('proposals', theme, surface)] : []),
    ]),
  },
});
