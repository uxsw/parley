import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { useState } from 'react';
import { Stack } from '../Stack/Stack';
import { Checkbox, CheckboxGroup } from './Checkbox';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'I agree to the terms and conditions', disabled: false, indeterminate: false },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // The label toggles the checkbox.
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('checkbox', { name: 'I agree to the terms and conditions' });
    await userEvent.click(canvas.getByText('I agree to the terms and conditions'));
    await expect(box).toBeChecked();
  },
};

export const WithHint: Story = {
  name: 'With a hint',
  args: { label: 'Send me updates', hint: 'About once a month. You can stop at any time.' },
};

const contactOptions = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone', hint: 'Between 9am and 5pm' },
  { value: 'post', label: 'Post' },
];

export const Group: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>(['email']);
    return (
      <CheckboxGroup
        legend="How can we contact you?"
        hint="Select all that apply"
        name="contact"
        options={contactOptions}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

const onUncontrolledChange = fn();

/** Give a defaultValue to let the group keep track of its own choices. onValueChange still reports them. */
export const GroupUncontrolled: Story = {
  name: 'Group with a default value',
  render: () => (
    <CheckboxGroup
      legend="How can we contact you?"
      hint="Select all that apply"
      name="contact-default"
      options={contactOptions}
      defaultValue={['email']}
      onValueChange={onUncontrolledChange}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    onUncontrolledChange.mockClear();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Post' }));
    await expect(onUncontrolledChange).toHaveBeenLastCalledWith(['email', 'post']);
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Email' }));
    await expect(onUncontrolledChange).toHaveBeenLastCalledWith(['post']);
    await expect(canvas.getByRole('checkbox', { name: 'Post' })).toBeChecked();
  },
};

export const GroupWithError: Story = {
  name: 'Group with an error',
  render: () => (
    <CheckboxGroup
      legend="How can we contact you?"
      error="Select at least one way to contact you"
      name="contact-error"
      options={contactOptions}
    />
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap={3}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate (some selected)" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled defaultChecked />
    </Stack>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Stack direction="row" gap={6}>
            <Checkbox label="Unchecked" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Indeterminate" indeterminate />
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
