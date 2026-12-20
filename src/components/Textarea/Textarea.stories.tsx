import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Stack } from '../Stack/Stack';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: {
    label: 'What happened?',
    rows: 5,
    fixed: false,
    disabled: false,
    readOnly: false,
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  name: 'With a hint',
  args: { hint: 'Include dates and places if you know them' },
};

export const WithError: Story = {
  name: 'With an error',
  args: { error: 'Tell us what happened' },
  // The error is announced with the field and marks it invalid.
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'What happened?' });
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(/Error: Tell us what happened/);
  },
};

export const Growing: Story = {
  name: 'Growing with the answer',
  args: { label: 'Comment', rows: 2 },
  // Taller with each line, then it stops and scrolls.
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Comment' });
    const start = field.offsetHeight;
    await userEvent.type(field, 'One\nTwo');
    await expect(field.offsetHeight).toBe(start);
    await userEvent.type(field, '\nThree\nFour');
    await expect(field.offsetHeight).toBeGreaterThan(start);
    await userEvent.type(field, '\n'.repeat(30));
    await expect(field.scrollHeight).toBeGreaterThan(field.clientHeight);
    await userEvent.clear(field);
    await expect(field.offsetHeight).toBe(start);
  },
};

export const Fixed: Story = {
  name: 'Fixed height',
  args: { fixed: true, rows: 3 },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'What happened?' });
    const start = field.offsetHeight;
    await userEvent.type(field, 'One\nTwo\nThree\nFour\nFive');
    await expect(field.offsetHeight).toBe(start);
  },
};

export const CharacterLimit: Story = {
  name: 'With a character limit',
  args: { label: 'Message', characterLimit: 40 },
  // The limit, then how many are left, then how many are too many. Nothing pasted is lost.
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Message' });
    await expect(field).toHaveAccessibleDescription('Up to 40 characters');
    await userEvent.type(field, 'The parcel arrived on Tuesday, but');
    await expect(field).toHaveAccessibleDescription('6 characters left');
    await userEvent.paste(' the box was open');
    await expect(field).toHaveValue('The parcel arrived on Tuesday, but the box was open');
    await expect(field).toHaveAccessibleDescription('11 characters too many');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  },
};

export const ReadOnly: Story = {
  name: 'Read only',
  args: {
    label: 'Delivery notes',
    rows: 2,
    defaultValue: 'Leave with a neighbour if nobody answers.\nThe side gate is usually open.',
    readOnly: true,
  },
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
          <Textarea label="Comments" hint="What went well?" rows={2} characterLimit={200} />
          <Textarea label="Message" rows={2} error="Enter a message" />
          <Textarea label="Summary" rows={2} characterLimit={10} defaultValue="Far too long" />
          <Textarea label="Delivery notes" rows={2} defaultValue="Side gate is open" readOnly />
          <Textarea label="Account notes" rows={2} defaultValue="Closed" disabled />
        </div>
      ))}
    </Stack>
  ),
};
