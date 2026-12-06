import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Download,
  ExternalLink,
  Eye,
  Info,
  Mail,
  Menu,
  Minus,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  TriangleAlert,
  Upload,
  User,
  X,
} from 'lucide-react';
import { expect } from 'storybook/test';
import { Button, Stack } from '../../src';
import { ArrowRightIcon, CloseIcon, PlusIcon } from '../../src/stories/icons';
import { proposalDecorator } from '../../src/stories/proposal';
import { Icon } from './Icon';
import './_icon-set.scss';

const meta = {
  title: 'Proposals/Lucide icon set',
  component: Icon,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [proposalDecorator('icon-set')],
  args: { icon: Plus },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Today's placeholder icons next to Lucide, in the same buttons. */
export const Comparison: Story = {
  render: () => (
    <div className="sb-compare">
      <Stack gap={3}>
        <strong>Current: placeholder icons</strong>
        <Stack direction="row" gap={3}>
          <Button iconStart={<PlusIcon />}>Add item</Button>
          <Button variant="secondary" iconEnd={<ArrowRightIcon />}>
            Continue
          </Button>
          <Button variant="tertiary" iconStart={<CloseIcon />} aria-label="Close" />
        </Stack>
      </Stack>
      <Stack gap={3}>
        <strong>Proposed: Lucide</strong>
        <Stack direction="row" gap={3}>
          <Button iconStart={<Icon icon={Plus} />}>Add item</Button>
          <Button variant="secondary" iconEnd={<Icon icon={ArrowRight} />}>
            Continue
          </Button>
          <Button variant="tertiary" iconStart={<Icon icon={X} />} aria-label="Close" />
        </Stack>
      </Stack>
    </div>
  ),
};

export const Default: Story = {};

/** inherit follows the text size; sm, md and lg are fixed. */
export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap={4}>
      <Icon {...args} size="sm" />
      <Icon {...args} size="md" />
      <Icon {...args} size="lg" />
      <span>
        Inherit <Icon {...args} />
      </span>
    </Stack>
  ),
};

/** Lucide icons in Button, at every size and shape. */
export const InButtons: Story = {
  name: 'In buttons',
  render: () => (
    <Stack gap={4}>
      <Stack direction="row" gap={3}>
        <Button size="sm" iconStart={<Icon icon={Plus} />}>
          Add item
        </Button>
        <Button iconStart={<Icon icon={Plus} />}>Add item</Button>
        <Button size="lg" iconEnd={<Icon icon={ArrowRight} />}>
          Start now
        </Button>
      </Stack>
      <Stack direction="row" gap={3}>
        <Button variant="secondary" iconStart={<Icon icon={Download} />}>
          Download
        </Button>
        <Button variant="tertiary" iconStart={<Icon icon={Trash2} />}>
          Delete
        </Button>
        <Button shape="round" iconStart={<Icon icon={Plus} />} aria-label="Add item" />
        <Button variant="secondary" iconStart={<Icon icon={Search} />} aria-label="Search" />
      </Stack>
    </Stack>
  ),
};

const common = {
  Plus,
  Minus,
  X,
  Check,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Search,
  Menu,
  Info,
  CircleAlert,
  TriangleAlert,
  CircleCheck,
  Trash2,
  Pencil,
  Download,
  Upload,
  ExternalLink,
  Settings,
  User,
  Calendar,
  Mail,
  Eye,
};

/** Icons most interfaces need, at the default 20px. */
export const Common: Story = {
  render: () => (
    <Stack direction="row" gap={6}>
      {Object.entries(common).map(([name, icon]) => (
        <Stack key={name} gap={2}>
          <Icon icon={icon} size="md" />
          <small>{name}</small>
        </Stack>
      ))}
    </Stack>
  ),
};

/** A label makes an icon an image with a name; without one it's hidden. */
export const Meaningful: Story = {
  render: () => (
    <Stack direction="row" gap={2}>
      <Icon icon={TriangleAlert} size="md" label="Warning" />
      <span>Your session ends in 5 minutes</span>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Warning' })).toBeVisible();
  },
};

export const Decorative: Story = {
  render: () => <Button iconStart={<Icon icon={Plus} />}>Add item</Button>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Add item' })).toBeVisible();
    await expect(canvas.queryAllByRole('img')).toHaveLength(0);
  },
};
