import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Stack } from '../Stack/Stack';
import { Field } from './Field';

const meta = {
  title: 'Components/Field',
  component: Field,
  args: {
    label: 'Reference number',
    hint: 'It’s on the letter we sent you',
    children: (control) => <input className="pl-text-input" {...control} />,
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithError: Story = {
  name: 'With an error',
  args: { error: 'Enter your reference number' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Reference number' });
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription(
      'It’s on the letter we sent you Error: Enter your reference number',
    );
  },
};

export const CustomControl: Story = {
  name: 'Wrapping a custom control',
  args: {
    label: 'Start date',
    hint: 'The first day of your new job',
    children: (control) => (
      <input className="pl-text-input" type="date" name="start-date" required {...control} />
    ),
  },
  play: async ({ canvas }) => {
    // Empty and required, but nobody has made a mistake yet.
    await expect(canvas.getByLabelText('Start date')).toHaveAttribute('aria-invalid', 'false');
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Field {...args} error="Enter your reference number" />
        </div>
      ))}
    </Stack>
  ),
};
