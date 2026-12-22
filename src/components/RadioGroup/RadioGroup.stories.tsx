import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { RadioGroup } from './RadioGroup';

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  args: {
    legend: 'How would you like to be contacted?',
    name: 'contact',
    options: [
      { value: 'email', label: 'Email' },
      { value: 'phone', label: 'Phone', hint: 'We’ll call between 9am and 5pm' },
      { value: 'post', label: 'Post' },
    ],
  },
  argTypes: { options: { control: false } },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { onValueChange: fn() },
  // Radios are grouped under the legend, choosing one is exclusive, and the value is reported.
  play: async ({ args, canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'How would you like to be contacted?' });
    await userEvent.click(within(group).getByLabelText('Phone'));
    await expect(within(group).getByRole('radio', { name: 'Phone' })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith('phone');
    await userEvent.click(within(group).getByLabelText('Email'));
    await expect(within(group).getByRole('radio', { name: 'Phone' })).not.toBeChecked();
  },
};

export const Inline: Story = {
  name: 'Inline (yes or no)',
  args: {
    legend: 'Have you lived here for more than 3 years?',
    name: 'lived',
    inline: true,
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
};

export const WithError: Story = {
  name: 'With an error',
  args: { name: 'contact-error', error: 'Select how you would like to be contacted' },
  // The error belongs to the question, and marks every radio in it invalid.
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group')).toHaveAccessibleDescription(
      /Error: Select how you would like/,
    );
    for (const radio of canvas.getAllByRole('radio')) {
      await expect(radio).toHaveAttribute('aria-invalid', 'true');
    }
  },
};

/** Check on submit, move focus to the question, and clear the error as soon as it's answered. */
export const CheckedOnSubmit: Story = {
  name: 'Checking on submit',
  render: () => {
    const delivery = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState('');
    const [error, setError] = useState<string>();
    return (
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (value) return;
          setError('Select a delivery option');
          delivery.current?.focus();
        }}
      >
        <Stack gap={4}>
          <RadioGroup
            ref={delivery}
            legend="How should we deliver your order?"
            name="delivery"
            required
            error={error}
            value={value}
            onValueChange={(next) => {
              setValue(next);
              setError(undefined);
            }}
            options={[
              { value: 'standard', label: 'Standard', hint: '3 to 5 working days, free' },
              { value: 'express', label: 'Express', hint: 'Next working day, £6' },
            ]}
          />
          <Button type="submit">Continue</Button>
        </Stack>
      </form>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const standard = canvas.getByRole('radio', { name: 'Standard' });
    const express = canvas.getByRole('radio', { name: 'Express' });
    // Required, but nothing is wrong yet.
    await expect(standard).toBeRequired();
    await expect(standard).toHaveAttribute('aria-invalid', 'false');
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(standard).toHaveFocus();
    await expect(standard).not.toBeChecked();
    await expect(standard).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.getByText('Select a delivery option')).toBeVisible();
    await userEvent.click(express);
    await expect(express).toBeChecked();
    await expect(express).toHaveAttribute('aria-invalid', 'false');
  },
};

export const LongLabels: Story = {
  name: 'Long labels',
  args: {
    legend: 'Who are you applying for?',
    name: 'applying',
    options: [
      {
        value: 'self',
        label:
          'Myself, and I’m happy for you to contact me about this application by email, phone or post',
      },
      {
        value: 'other',
        label:
          'Someone else, and I have their written permission to give you their details and answer questions for them',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '20rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={6}>
      <RadioGroup
        legend="Selected and not selected"
        name="states"
        defaultValue="selected"
        options={[
          { value: 'selected', label: 'Selected' },
          { value: 'not-selected', label: 'Not selected' },
          {
            value: 'disabled',
            label: 'Disabled',
            hint: 'Not available in your area',
            disabled: true,
          },
        ]}
      />
      <RadioGroup
        legend="Disabled"
        hint="You can change this once your order has arrived"
        name="states-disabled"
        defaultValue="selected"
        options={[
          { value: 'selected', label: 'Disabled and selected', disabled: true },
          { value: 'not-selected', label: 'Disabled', disabled: true },
        ]}
      />
    </Stack>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <RadioGroup
            {...args}
            name={`contact-${s}`}
            defaultValue="email"
            inline
            error="Select another way to be contacted"
            options={[
              { value: 'email', label: 'Email' },
              { value: 'phone', label: 'Phone', hint: 'Between 9am and 5pm' },
              { value: 'post', label: 'Post', disabled: true },
            ]}
          />
        </div>
      ))}
    </Stack>
  ),
};
