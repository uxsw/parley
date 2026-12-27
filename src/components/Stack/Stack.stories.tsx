import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { TextInput } from '../TextInput/TextInput';
import { Stack } from './Stack';

const Box = ({ label }: { label: string }) => <div className="sb-box">{label}</div>;

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  args: { gap: 4, direction: 'column' },
  argTypes: {
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20] },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    align: { control: 'inline-radio', options: [undefined, 'start', 'center', 'end'] },
  },
  render: (args) => (
    <Stack {...args}>
      <Box label="One" />
      <Box label="Two" />
      <Box label="Three" />
    </Stack>
  ),
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Column: Story = {};
export const Row: Story = { args: { direction: 'row', gap: 2 } };

/** Lines the button up with the field, not with the middle of the field and its label. */
export const AlignEnd: Story = {
  name: 'Row, aligned to the end',
  render: () => (
    <Stack direction="row" gap={3} align="end">
      <TextInput label="Search orders" type="search" />
      <Button variant="secondary" size="lg">
        Search
      </Button>
    </Stack>
  ),
};

/** Children keep their own width instead of stretching. */
export const AlignStart: Story = {
  name: 'Column, aligned to the start',
  args: { align: 'start' },
};
