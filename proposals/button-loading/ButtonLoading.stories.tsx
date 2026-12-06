import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import { Button as CurrentButton, Stack } from '../../src';
import { ArrowRightIcon, PlusIcon } from '../../src/stories/icons';
import { proposalDecorator } from '../../src/stories/proposal';
import { Button } from './Button';
import './_button-loading.scss';

const meta = {
  title: 'Proposals/Button loading state',
  component: Button,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [proposalDecorator('button-loading')],
  args: { children: 'Save and continue', loading: true },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Today's pattern next to the proposal. */
export const Comparison: Story = {
  render: () => (
    <div className="sb-compare">
      <Stack gap={3}>
        <strong>Current: disabled, label changed</strong>
        <div>
          <CurrentButton disabled>Saving…</CurrentButton>
        </div>
      </Stack>
      <Stack gap={3}>
        <strong>Proposed: loading state</strong>
        <div>
          <Button loading>Save and continue</Button>
        </div>
      </Stack>
    </div>
  ),
};

export const Loading: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args}>Save and continue</Button>
      <Button {...args} variant="secondary">
        Send again
      </Button>
      <Button {...args} variant="tertiary">
        Refresh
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

/** The spinner replaces the start icon, so the label stays put. */
export const WithIcons: Story = {
  name: 'With icons',
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args} iconStart={<PlusIcon />}>
        Add item
      </Button>
      <Button {...args} iconEnd={<ArrowRightIcon />}>
        Continue
      </Button>
      <Button
        {...args}
        shape="round"
        iconStart={<PlusIcon />}
        aria-label="Add item"
        children={undefined}
      />
    </Stack>
  ),
};

function SaveDemo({ onSave }: { onSave: () => void }) {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      loading={loading}
      onClick={() => {
        onSave();
        setLoading(true);
      }}
    >
      Save and continue
    </Button>
  );
}

/** Pressing starts loading; further presses are ignored and focus stays on the button. */
export const PressWhileLoading: Story = {
  name: 'Press while loading',
  args: { loading: false, onClick: fn() },
  render: (args) => <SaveDemo onSave={() => args.onClick?.({} as never)} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save and continue' });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
