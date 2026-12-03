import type { Meta, StoryObj } from '@storybook/react-vite';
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

export const WithError: Story = {
  name: 'With an error',
  args: { error: 'Enter your address' },
};
