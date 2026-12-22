import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useRef, useState } from 'react';
import { Fieldset } from '../Fieldset/Fieldset';
import { Link } from '../Link/Link';
import { Stack } from '../Stack/Stack';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  args: { label: 'Email notifications', disabled: false },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Announced as a switch; toggles from its label and with the Space key.
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' });
    await userEvent.click(canvas.getByText('Email notifications'));
    await expect(control).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(control).not.toBeChecked();
  },
};

export const WithHint: Story = {
  name: 'With a hint',
  args: { label: 'Public profile', hint: 'Anyone can find your workspace by name' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch')).toHaveAccessibleDescription(/Anyone can find/);
  },
};

export const WithLink: Story = {
  name: 'With a link in the label',
  args: {
    label: (
      <>
        Share usage data, as set out in the{' '}
        <Link href="#privacy" external>
          privacy notice
        </Link>
      </>
    ),
  },
};

const failToSave = () =>
  new Promise<void>((_, reject) => setTimeout(() => reject(new Error('Offline')), 500));

/** Move the switch at once. If the change can't be saved, put it back and say why. */
export const FailedToSave: Story = {
  name: 'When a change can’t be saved',
  render: () => {
    const saved = useRef(false);
    const [on, setOn] = useState(false);
    const [error, setError] = useState<string>();
    const change = async (next: boolean) => {
      setOn(next);
      setError(undefined);
      try {
        await failToSave();
        saved.current = next;
      } catch {
        setOn(saved.current);
        setError('Email notifications are still off. Check your connection and try again');
      }
    };
    return (
      <Switch
        label="Email notifications"
        checked={on}
        error={error}
        onChange={(e) => change(e.target.checked)}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('switch', { name: 'Email notifications' });
    await userEvent.click(control);
    await expect(control).toBeChecked();
    await expect(await canvas.findByText(/are still off/)).toBeVisible();
    await expect(control).not.toBeChecked();
    // Described by the error, but not invalid: it's back at a value that works.
    await expect(control).toHaveAccessibleDescription(/Error: Email notifications are still off/);
    await expect(control).not.toHaveAttribute('aria-invalid');
    await expect(control).toHaveFocus();
  },
};

/** Group related settings in a Fieldset. Each switch still works on its own. */
export const Group: Story = {
  render: () => (
    <Fieldset legend="Email me about">
      <Switch label="Replies to my comments" defaultChecked />
      <Switch label="New members" />
      <Switch label="Product news" hint="About once a month" />
    </Fieldset>
  ),
};

export const States: Story = {
  render: () => (
    <Stack gap={3}>
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled" disabled />
      <Switch label="Disabled and on" disabled defaultChecked />
    </Stack>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Stack direction="row" gap={6}>
            <Switch label="Off" />
            <Switch label="On" defaultChecked />
            <Switch label="Disabled" disabled defaultChecked />
            <Switch label="Updates" error="Updates are still off. Try again" />
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
