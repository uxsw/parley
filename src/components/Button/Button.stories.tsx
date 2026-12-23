import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';
import { Add, ArrowRight } from '@carbon/icons-react';
import { Dialog } from '../Dialog/Dialog';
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
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'danger'] },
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

/** Confirms a destructive action, usually inside the dialog that has explained it. */
export const Danger: Story = { args: { variant: 'danger', children: 'Delete key' } };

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
      <Button {...args} variant="danger">
        Danger
      </Button>
    </Stack>
  ),
};

function DeleteKeyDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="tertiary" onClick={() => setOpen(true)}>
        Delete key
      </Button>
      <Dialog
        open={open}
        onClose={close}
        role="alertdialog"
        title="Delete this API key?"
        size="sm"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep key
            </Button>
            <Button variant="danger" onClick={close}>
              Delete key
            </Button>
          </>
        }
      >
        <p>Requests signed with this key will fail straight away. You can’t undo this.</p>
      </Dialog>
    </>
  );
}

/** The trigger stays neutral; only the button that confirms is red. Focus starts on the safe choice. */
export const ConfirmingADestructiveAction: Story = {
  name: 'Confirming a destructive action',
  parameters: { controls: { disable: true } },
  render: () => <DeleteKeyDemo />,
};

export const ConfirmingADestructiveActionTest: Story = {
  ...ConfirmingADestructiveAction,
  // Storybook runs play as soon as a story opens, so this copy is only for npm test.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Delete key' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('alertdialog', { name: 'Delete this API key?' });
    const confirm = within(dialog).getByRole('button', { name: 'Delete key' });
    await expect(confirm).toHaveClass('pl-button--danger');
    const keep = within(dialog).getByRole('button', { name: 'Keep key' });
    await expect(keep).toHaveFocus();
    await userEvent.click(keep);
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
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
      <Button variant="danger" disabled>
        Danger
      </Button>
    </Stack>
  ),
};

/** In progress. The spinner takes the start icon's place, and the label stays. */
export const Loading: Story = {
  render: () => (
    <Stack direction="row" gap={3}>
      <Button loading>Save and continue</Button>
      <Button variant="secondary" loading>
        Send again
      </Button>
      <Button variant="tertiary" loading>
        Refresh
      </Button>
      <Button variant="danger" loading>
        Delete key
      </Button>
    </Stack>
  ),
};

export const LoadingSizesAndIcons: Story = {
  name: 'Loading: sizes and icons',
  render: () => (
    <Stack direction="row" gap={3}>
      <Button size="sm" loading>
        Small
      </Button>
      <Button size="lg" loading>
        Large
      </Button>
      <Button iconStart={<Add />} loading>
        Add item
      </Button>
      <Button iconEnd={<ArrowRight />} loading>
        Continue
      </Button>
      <Button shape="round" iconStart={<Add />} aria-label="Add item" loading />
    </Stack>
  ),
};

function SaveDemo({ onSave }: { onSave?: () => void }) {
  const [saving, setSaving] = useState(false);
  const save = () => {
    onSave?.();
    setSaving(true);
    // Stands in for a request to your server.
    setTimeout(() => setSaving(false), 2000);
  };
  return (
    <Button loading={saving} loadingLabel="Saving" onClick={save}>
      Save and continue
    </Button>
  );
}

/** Press it. It ignores more presses until it's done, and keeps focus. */
export const PressToLoad: Story = {
  name: 'Press to load',
  parameters: { controls: { disable: true } },
  render: () => <SaveDemo />,
};

export const PressToLoadTest: Story = {
  ...PressToLoad,
  tags: ['!dev', '!autodocs'],
  args: { onClick: fn() },
  render: (args) => <SaveDemo onSave={() => args.onClick?.({} as never)} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save and continue' });
    const status = canvas.getByRole('status');
    await expect(status).toBeEmptyDOMElement();
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).toHaveFocus();
    await expect(status).toHaveTextContent('Saving');
    await expect(button).toHaveAccessibleDescription('Saving');
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(button).not.toHaveAttribute('aria-disabled'), { timeout: 4000 });
    await expect(button).toHaveFocus();
    await expect(status).toBeEmptyDOMElement();
  },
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
            <Button variant="danger">Danger</Button>
            <Button shape="round" iconStart={<Add />} aria-label="Add" />
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
