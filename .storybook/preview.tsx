import type { Preview } from '@storybook/react-vite';
// Default theme typefaces, self-hosted from Fontsource: IBM Plex Sans (variable, 100–700, with
// italics) and IBM Plex Mono (static weights; there is no variable version).
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/ibm-plex-sans/wght-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/400-italic.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/ibm-plex-mono/700.css';
// Bricolage Grotesque for headings (variable, 200–800). opsz.css includes its optical sizes, which
// the browser picks by itself: plainer when small, more characterful when large.
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '../src/styles/parley.scss';
import './docs.css';
import tokens from '../src/generated/tokens.json';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // Accessibility checks run on every story. 'error' fails Storybook tests on violations.
    a11y: { test: 'error' },
    // Principles opens first, so newcomers land on the design thinking before the components.
    // Proposals come last: they are explorations, not part of the system.
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Principles', '*'],
          'Components',
          'Specimens',
          ['About specimens', '*'],
          'Proposals',
          ['About proposals', '*'],
          '*',
        ],
      },
    },
  },
  globalTypes: {
    // The Theme switcher only appears if a project adds a second theme in tokens/themes.
    ...(tokens.themes.length > 1 && {
      theme: {
        description: 'Theme',
        toolbar: {
          title: 'Theme',
          icon: 'mirror',
          items: tokens.themes,
          dynamicTitle: true,
        },
      },
    }),
    surface: {
      description: 'Surface the story sits on',
      toolbar: {
        title: 'Surface',
        icon: 'paintbrush',
        items: ['default', 'subtle', 'inverse', 'brand'],
        dynamicTitle: true,
      },
    },
  },
  // Tests set VITE_PL_THEME and VITE_PL_SURFACE to run every story on each (see vitest.config.ts).
  initialGlobals: {
    theme: import.meta.env.VITE_PL_THEME ?? tokens.defaultTheme,
    surface: import.meta.env.VITE_PL_SURFACE ?? 'default',
  },
  decorators: [
    // parameters.bleed drops the canvas padding, for full-page specimens.
    (Story, { globals, parameters }) => (
      <div
        data-theme={globals.theme}
        data-surface={globals.surface}
        className={parameters.bleed ? 'sb-canvas sb-canvas--bleed' : 'sb-canvas'}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
