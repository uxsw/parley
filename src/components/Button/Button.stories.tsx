import type { Meta, StoryObj } from '@storybook/react-vite';
import { Add, ArrowRight } from '@carbon/icons-react';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Save and continue',
    variant: 'primary',
    size: 'md',
    shape: 'default',
    disabled: false,
    fullWidth: false,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    shape: { control: 'inline-radio', options: ['default', 'round'] },
    iconStart: { control: false },
    iconEnd: { control: false },
    href: { control: 'text' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } };

export const Tertiary: Story = { args: { variant: 'tertiary', children: 'Skip for now' } };

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="tertiary">
        Tertiary
      </Button>
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </Stack>
  ),
};

export const Round: Story = {
  name: 'Round (pill and circle)',
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args} shape="round">
        Get started
      </Button>
      <Button {...args} shape="round" variant="secondary" iconStart={<Add />}>
        Add item
      </Button>
      <Button shape="round" iconStart={<Add />} aria-label="Add item" />
      <Button
        shape="round"
        variant="secondary"
        size="sm"
        iconStart={<Icon name="close" />}
        aria-label="Close"
      />
    </Stack>
  ),
};

export const WithIcons: Story = {
  name: 'With icons',
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args} iconStart={<Add />}>
        Add item
      </Button>
      <Button {...args} variant="secondary" iconEnd={<ArrowRight />}>
        Next
      </Button>
      <Button variant="tertiary" iconStart={<Icon name="close" />} aria-label="Close" />
    </Stack>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Stack direction="row" gap={3}>
      <Button disabled>Primary</Button>
      <Button variant="secondary" disabled>
        Secondary
      </Button>
      <Button variant="tertiary" disabled>
        Tertiary
      </Button>
    </Stack>
  ),
};

export const AsLink: Story = {
  name: 'As a link',
  args: { href: '#next', children: 'Start now', iconEnd: <ArrowRight /> },
};

export const FullWidth: Story = {
  name: 'Full width',
  args: { fullWidth: true },
  render: (args) => (
    <div style={{ maxWidth: '24rem' }}>
      <Button {...args} />
    </div>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Stack direction="row" gap={3}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button shape="round" iconStart={<Add />} aria-label="Add" />
            <Button disabled>Disabled</Button>
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
