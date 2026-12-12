import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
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
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <RadioGroup {...args} name={`contact-${s}`} defaultValue="email" inline />
        </div>
      ))}
    </Stack>
  ),
};
