import type { Preview } from '@storybook/react-vite';
import '../src/styles/pilotlight.scss';
import './docs.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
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
  initialGlobals: { surface: 'default' },
  decorators: [
    (Story, { globals }) => (
      <div data-surface={globals.surface} className="sb-canvas">
        <Story />
      </div>
    ),
  ],
};

export default preview;
