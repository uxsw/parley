import type { Preview } from '@storybook/react-vite';
import { create } from 'storybook/theming';
// Default theme typefaces, self-hosted from Fontsource: Geist (variable, 100–900, with italics)
// and IBM Plex Mono (static weights; there is no variable version).
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist/wght-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/400-italic.css';
import '@fontsource/ibm-plex-mono/600.css';
import '../src/styles/parley.scss';
import './docs.css';
import tokens from '../src/generated/tokens.json';
import typography from '../tokens/primitive/typography.json';

// Docs pages have their own Storybook theme, separate from the frame's in manager.ts. Without it,
// their text falls back to Storybook's default typeface instead of Parley's.
const docsTheme = create({
  base: 'light',
  fontBase: typography['font-family'].sans.$value.join(', '),
  fontCode: typography['font-family'].mono.$value.join(', '),
});

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    docs: { theme: docsTheme },
    // Accessibility checks run on every story. 'error' fails Storybook tests on violations.
    a11y: { test: 'error' },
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
