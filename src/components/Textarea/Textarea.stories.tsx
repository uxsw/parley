import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Stack/Stack';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: {
    label: 'What happened?',
    hint: 'Include dates and places if you know them',
    disabled: false,
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithError: Story = {
  name: 'With an error',
  args: { error: 'Tell us what happened' },
};

export const Disabled: Story = {
  args: { defaultValue: 'Submitted on 3 December', disabled: true },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Textarea label="Comments" rows={3} placeholder="Optional" />
        </div>
      ))}
    </Stack>
  ),
};
