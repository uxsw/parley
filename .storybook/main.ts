import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import { build, type Plugin } from 'vite';

// The live site is Storybook's build, so its 404 page (site/) is built along with it, into the same
// folder. The web host serves 404.html for any address that doesn't exist.
const sitePages = (): Plugin => {
  let outDir: string;
  return {
    name: 'parley-site-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      await build({
        configFile: fileURLToPath(new URL('../site/vite.config.ts', import.meta.url)),
        build: { outDir },
      });
    },
  };
};

// Parley's website (www/) is published from the same folder, under /next/ until it's ready. Astro
// runs on its own, because it and Storybook each expect to be in charge of Vite.
const website = (): Plugin => {
  let outDir: string;
  return {
    name: 'parley-website',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir, 'next');
    },
    closeBundle() {
      execFileSync('npx', ['astro', 'build', '--root', 'www', '--outDir', outDir], {
        cwd: fileURLToPath(new URL('..', import.meta.url)),
        env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
        stdio: 'inherit',
      });
    },
  };
};

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(ts|tsx)',
    // Design proposals: coded versions of Figma explorations, kept apart from the system.
    '../proposals/**/*.mdx',
    '../proposals/**/*.stories.@(ts|tsx)',
  ],
  // The sidebar order. Principles opens first, so newcomers land on the design thinking before the
  // components. Proposals come last: they are explorations, not part of the system.
  storySorts: [
    {
      order: [
        'Foundations',
        ['Principles', '*'],
        'Guides',
        'Components',
        'Layout',
        'Recipes',
        ['About recipes', '*'],
        'Specimens',
        ['About specimens', '*'],
        'Proposals',
        ['About proposals', '*'],
        '*',
      ],
    },
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  staticDirs: [
    // The Parley mark: serves brand/favicon.svg, linked in manager-head.html.
    { from: '../brand', to: '/' },
    // The AI guidelines, so any AI tool can be given one link: <site>/parley.md.
    { from: '../parley.md', to: '/parley.md' },
  ],
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), sitePages(), website()],
  }),
};

export default config;
