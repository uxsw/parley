import type { Meta, StoryObj } from '@storybook/react-vite';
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
};

export const CustomControl: Story = {
  name: 'Wrapping a custom control',
  args: {
    label: 'Date of birth',
    hint: 'For example, 27 3 1985',
    children: (control) => <input className="pl-text-input" type="date" {...control} />,
  },
};
