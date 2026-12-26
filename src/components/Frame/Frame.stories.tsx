import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Button } from '../Button/Button';
import { Grid } from '../Grid/Grid';
import { Stack } from '../Stack/Stack';
import { Switch } from '../Switch/Switch';
import { TextInput } from '../TextInput/TextInput';
import { Frame } from './Frame';

const meta = {
  title: 'Components/Frame',
  component: Frame,
  args: { children: <TextInput label="Project name" /> },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'lg'] },
    align: { control: 'inline-radio', options: ['stretch', 'center'] },
    children: { control: false },
  },
} satisfies Meta<typeof Frame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
  args: { size: 'lg' },
  // A field stops growing at 20rem, and sits in the middle.
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox');
    await expect(input.getBoundingClientRect().width).toBeLessThanOrEqual(320);
  },
};

export const Centered: Story = {
  name: 'Something narrow, centred',
  args: { size: 'lg', align: 'center', children: <Switch label="Email me updates" /> },
};

export const SeveralThings: Story = {
  name: 'Several things',
  args: {
    children: (
      <Stack direction="row" gap={3}>
        <Button>Publish</Button>
        <Button variant="secondary">Preview</Button>
      </Stack>
    ),
  },
};

export const Narrow: Story = {
  name: 'In a narrow space',
  args: { size: 'lg' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '14rem' }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector('.pl-frame')!;
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Grid>
            <Frame>
              <TextInput label={`A field on ${surface}`} />
            </Frame>
            <Frame align="center">
              <Button>Publish</Button>
            </Frame>
          </Grid>
        </div>
      ))}
    </Stack>
  ),
};
