import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';
import { Tabs } from './Tabs';

const items = [
  {
    value: 'details',
    label: 'Details',
    content: <p>Your name, date of birth and contact details.</p>,
  },
  {
    value: 'address',
    label: 'Address',
    content: <p>Where you live and how long you’ve lived there.</p>,
  },
  { value: 'documents', label: 'Documents', content: <p>Upload proof of identity and address.</p> },
];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { label: 'Application sections', items },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Arrow keys move between tabs and show the matching panel.
  play: async ({ canvas, userEvent }) => {
    const tabs = canvas.getAllByRole('tab');
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(tabs[0]);
    await userEvent.keyboard('{ArrowRight}');
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    await expect(tabs[1]).toHaveFocus();
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Where you live');
  },
};

export const WithCounts: Story = {
  name: 'With counts',
  args: {
    label: 'Application record',
    items: [
      { value: 'documents', label: 'Documents', count: 12, content: <p>Twelve documents.</p> },
      { value: 'comments', label: 'Comments', count: 3, content: <p>Three comments.</p> },
      {
        value: 'decisions',
        label: 'Decisions',
        count: 0,
        content: <p>No decisions yet. They appear here once a caseworker has reviewed it.</p>,
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Documents 12' })).toBeVisible();
    await expect(canvas.getByRole('tab', { name: 'Decisions 0' })).toBeVisible();
  },
};

/** The text under the tabs says why one can't be opened. */
export const DisabledTab: Story = {
  name: 'With a disabled tab',
  args: {
    items: [
      { value: 'details', label: 'Details', content: <p>Decisions open once you apply.</p> },
      { value: 'address', label: 'Address', content: <p>Where you live.</p> },
      { value: 'decisions', label: 'Decisions', disabled: true, content: null },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const [details, address, decisions] = canvas.getAllByRole('tab');
    await expect(decisions).toBeDisabled();
    await userEvent.click(address);
    await userEvent.keyboard('{ArrowRight}');
    await expect(details).toHaveFocus();
    await expect(details).toHaveAttribute('aria-selected', 'true');
  },
};

/** Arrow keys only move focus. Enter or Space shows the panel. */
export const ManualActivation: Story = {
  name: 'Waiting for Enter',
  args: { activationMode: 'manual' },
  play: async ({ canvas, userEvent }) => {
    const [details, address] = canvas.getAllByRole('tab');
    await userEvent.click(details);
    await userEvent.keyboard('{ArrowRight}');
    await expect(address).toHaveFocus();
    await expect(details).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(address).toHaveAttribute('aria-selected', 'true');
  },
};

/** An answer that needs fixing is on another tab, so saving opens that tab and moves focus to it. */
export const FormAcrossTabs: Story = {
  name: 'A form across tabs',
  render: function FormAcrossTabs() {
    const [tab, setTab] = useState('profile');
    const [error, setError] = useState('');
    return (
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const email = event.currentTarget.elements.namedItem('email') as HTMLInputElement;
          setError(email.value ? '' : 'Enter an email address');
          if (email.value) return;
          setTab('contact');
          requestAnimationFrame(() => email.focus());
        }}
      >
        <Stack gap={6}>
          <Tabs
            label="Your account"
            keepMounted
            value={tab}
            onValueChange={setTab}
            items={[
              {
                value: 'profile',
                label: 'Profile',
                content: <TextInput label="Display name" name="name" />,
              },
              {
                value: 'contact',
                label: 'Contact',
                content: (
                  <TextInput
                    label="Email address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    error={error}
                  />
                ),
              },
            ]}
          />
          <Stack direction="row">
            <Button type="submit" size="lg">
              Save
            </Button>
          </Stack>
        </Stack>
      </form>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Display name'), 'Jo');
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    const email = canvas.getByLabelText(/Email address/);
    await waitFor(() => expect(email).toHaveFocus());
    await expect(email).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Profile' }));
    await expect(canvas.getByLabelText('Display name')).toHaveValue('Jo');
  },
};

/** Tabs that don't fit scroll sideways, and fade at an edge that has more past it. */
export const ManyTabs: Story = {
  name: 'More than fit',
  args: {
    label: 'Workspace settings',
    items: [
      'Overview',
      'Activity',
      'Members',
      'Billing',
      'Integrations',
      'Security',
      'Advanced',
    ].map((t) => ({
      value: t.toLowerCase(),
      label: t,
      content: <p>{t} settings.</p>,
    })),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '28rem' }}>
        <Story />
      </div>
    ),
  ],
  // Choosing a tab brings it fully into view, with part of the next one.
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('tablist');
    const tab = canvas.getByRole('tab', { name: 'Integrations' });
    await expect(list.scrollLeft).toBe(0);
    await userEvent.click(tab);
    const clear = () => list.getBoundingClientRect().right - tab.getBoundingClientRect().right;
    await waitFor(() => expect(clear()).toBeGreaterThan(30));
    await userEvent.click(canvas.getByRole('tab', { name: 'Overview' }));
    await waitFor(() => expect(list.scrollLeft).toBe(0));
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Tabs label={`Sections on ${s}`} items={items} />
        </div>
      ))}
    </Stack>
  ),
};
