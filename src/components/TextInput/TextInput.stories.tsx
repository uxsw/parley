import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { TextInput } from './TextInput';

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  args: { label: 'Full name', size: 'md', disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  name: 'With a hint',
  args: {
    label: 'Email address',
    type: 'email',
    hint: 'We’ll only use this to send your receipt',
    autoComplete: 'email',
  },
};

export const WithError: Story = {
  name: 'With an error',
  // The error is announced with the field and marks it invalid.
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email address' });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(/Error: Enter an email address/);
  },
  args: {
    label: 'Email address',
    type: 'email',
    defaultValue: 'jo@',
    error: 'Enter an email address in the correct format, like name@example.com',
  },
};

export const Sizes: Story = {
  render: () => (
    <Stack gap={4}>
      <TextInput label="Small" size="sm" />
      <TextInput label="Medium" />
      <TextInput label="Large" size="lg" />
    </Stack>
  ),
};

export const WithButton: Story = {
  name: 'Next to a button',
  render: () => (
    <Stack direction="row" gap={3} style={{ alignItems: 'end' }}>
      <div style={{ flex: 1 }}>
        <TextInput label="Postcode" autoComplete="postal-code" />
      </div>
      <Button>Find address</Button>
    </Stack>
  ),
};

export const Disabled: Story = {
  args: { label: 'Account number', defaultValue: '12345678', disabled: true },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <TextInput
            label="Full name"
            hint="As it appears on your passport"
            placeholder="Jo Bloggs"
          />
          <TextInput label="Email address" defaultValue="jo@" error="Enter a valid email address" />
        </div>
      ))}
    </Stack>
  ),
};
