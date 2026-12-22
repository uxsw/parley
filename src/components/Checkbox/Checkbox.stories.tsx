import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { Link } from '../Link/Link';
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

export const WithError: Story = {
  name: 'With an error',
  args: { error: 'Agree to the terms and conditions to continue' },
  // The error is announced with the checkbox and marks it invalid.
  play: async ({ canvas }) => {
    const box = canvas.getByRole('checkbox', { name: 'I agree to the terms and conditions' });
    await expect(box).toHaveAttribute('aria-invalid', 'true');
    await expect(box).toHaveAccessibleDescription(/Error: Agree to the terms/);
  },
};

export const WithLink: Story = {
  name: 'With a link in the label',
  args: {
    label: (
      <>
        I agree to the{' '}
        <Link href="#terms" external>
          terms and conditions
        </Link>
      </>
    ),
  },
};

/** Check on submit, move focus to the checkbox, and clear the error as soon as it's fixed. */
export const CheckedOnSubmit: Story = {
  name: 'Checking on submit',
  render: () => {
    const terms = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string>();
    return (
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (terms.current?.checked) return;
          setError('Agree to the terms and conditions to continue');
          terms.current?.focus();
        }}
      >
        <Stack gap={4}>
          <Checkbox
            ref={terms}
            name="terms"
            label="I agree to the terms and conditions"
            required
            error={error}
            onChange={() => setError(undefined)}
          />
          <Button type="submit">Create account</Button>
        </Stack>
      </form>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('checkbox');
    // Required, but nothing is wrong yet.
    await expect(box).toHaveAttribute('aria-invalid', 'false');
    await userEvent.click(canvas.getByRole('button', { name: 'Create account' }));
    await expect(box).toHaveFocus();
    await expect(box).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.getByText('Agree to the terms and conditions to continue')).toBeVisible();
    await userEvent.click(box);
    await expect(box).toHaveAttribute('aria-invalid', 'false');
  },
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

const documents = [
  { value: 'contract', label: 'Contract' },
  { value: 'invoice', label: 'Invoice' },
  { value: 'receipt', label: 'Receipt' },
];

/** A checkbox above the group ticks everything in it. It shows a dash while only some are ticked. */
export const SelectAll: Story = {
  name: 'Select all',
  render: () => {
    const [chosen, setChosen] = useState<string[]>(['invoice']);
    const all = chosen.length === documents.length;
    return (
      <Stack gap={3}>
        <Checkbox
          label="Select all documents"
          checked={all}
          indeterminate={chosen.length > 0 && !all}
          onChange={(e) => setChosen(e.target.checked ? documents.map((d) => d.value) : [])}
        />
        <CheckboxGroup
          legend="Documents to download"
          name="documents"
          options={documents}
          value={chosen}
          onValueChange={setChosen}
        />
      </Stack>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole('checkbox', { name: 'Select all documents' });
    const contract = canvas.getByRole('checkbox', { name: 'Contract' });
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    await expect(all).toBeChecked();
    await expect(contract).toBeChecked();
    await userEvent.click(contract);
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    await userEvent.click(all);
    await expect(all).not.toBePartiallyChecked();
    await expect(contract).not.toBeChecked();
  },
};

export const States: Story = {
  render: () => (
    <Stack gap={3}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate (some selected)" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled defaultChecked />
      <Checkbox label="Disabled and indeterminate" disabled indeterminate />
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
            <Checkbox label="Disabled" disabled defaultChecked />
            <Checkbox label="Terms" error="Agree to the terms" />
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
