import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(ts|tsx)',
    // Design proposals: coded versions of Figma explorations, kept apart from the system.
    '../proposals/**/*.mdx',
    '../proposals/**/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  staticDirs: [
    // The Parley mark: serves brand/favicon.svg, linked in manager-head.html.
    { from: '../brand', to: '/' },
    // The AI guidelines, so any AI tool can be given one link: <site>/parley.md.
    { from: '../parley.md', to: '/parley.md' },
  ],
};

export default config;
