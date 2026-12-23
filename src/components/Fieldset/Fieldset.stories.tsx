import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';
import { Fieldset } from './Fieldset';

const meta = {
  title: 'Components/Fieldset',
  component: Fieldset,
  args: {
    legend: 'What is your address?',
    children: (
      <>
        <TextInput label="Address line 1" autoComplete="address-line1" />
        <TextInput label="Address line 2 (optional)" autoComplete="address-line2" />
        <TextInput label="Town or city" autoComplete="address-level2" />
        <TextInput label="Postcode" autoComplete="postal-code" />
      </>
    ),
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Fieldset>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The mistake belongs to the group: neither field is wrong on its own. */
export const WithError: Story = {
  name: 'With an error',
  args: {
    legend: 'How can we contact you?',
    hint: 'Fill in at least one',
    error: 'Enter an email address or a phone number',
    children: (
      <>
        <TextInput label="Email address" type="email" autoComplete="email" />
        <TextInput label="Phone number" type="tel" autoComplete="tel" />
      </>
    ),
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('group', { name: 'How can we contact you?' }),
    ).toHaveAccessibleDescription(
      'Fill in at least one Error: Enter an email address or a phone number',
    );
  },
};

export const OneFieldWrong: Story = {
  name: 'With an error on one field',
  args: {
    children: (
      <>
        <TextInput
          label="Address line 1"
          autoComplete="address-line1"
          defaultValue="12 Harbour Street"
        />
        <TextInput
          label="Town or city"
          autoComplete="address-level2"
          error="Enter a town or city"
        />
      </>
    ),
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Fieldset
            legend="How can we contact you?"
            hint="Fill in at least one"
            error="Enter an email address or a phone number"
          >
            <TextInput label="Email address" type="email" autoComplete="email" />
            <TextInput label="Phone number" type="tel" autoComplete="tel" />
          </Fieldset>
        </div>
      ))}
    </Stack>
  ),
};
