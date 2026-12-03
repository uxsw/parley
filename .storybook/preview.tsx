import type { Preview } from '@storybook/react-vite';
import '../src/styles/pilotlight.scss';
import './docs.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // Accessibility checks run on every story. 'error' fails Storybook tests on violations.
    a11y: { test: 'error' },
  },
  globalTypes: {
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
  // Tests set VITE_PL_SURFACE to run every story on each surface (see vitest.config.ts).
  initialGlobals: { surface: import.meta.env.VITE_PL_SURFACE ?? 'default' },
  decorators: [
    (Story, { globals }) => (
      <div data-surface={globals.surface} className="sb-canvas">
        <Story />
      </div>
    ),
  ],
};

export default preview;
