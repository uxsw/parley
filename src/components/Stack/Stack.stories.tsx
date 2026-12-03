import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from './Stack';

const Box = ({ label }: { label: string }) => <div className="sb-box">{label}</div>;

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  args: { gap: 4, direction: 'column' },
  argTypes: {
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20] },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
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
