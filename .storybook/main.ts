import type { StorybookConfig } from '@storybook/react-vite';
import { CSS_TARGET } from '../scripts/css-target.js';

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
  viteFinal: (vite) => ({ ...vite, build: { ...vite.build, cssTarget: CSS_TARGET } }),
  staticDirs: [
    // The Parley mark: serves brand/favicon.svg, linked in manager-head.html.
    { from: '../brand', to: '/' },
  ],
};

export default config;
