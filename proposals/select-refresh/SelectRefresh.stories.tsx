import type { CSSProperties } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import {
  Currency,
  Delivery,
  Enterprise,
  Purchase,
  User,
  UserMultiple,
  Wallet,
} from '@carbon/icons-react';
import { Button, Icon, Select as CurrentSelect, Stack, TextInput } from '../../src';
import { proposalDecorator } from '../../src/stories/proposal';
import { Select } from './Select';
import './_select-refresh.scss';

const countries = [
  { value: 'england', label: 'England' },
  { value: 'scotland', label: 'Scotland' },
  { value: 'wales', label: 'Wales' },
  { value: 'northern-ireland', label: 'Northern Ireland' },
  { value: 'elsewhere', label: 'Somewhere else' },
];

const payments = [
  { value: 'card', label: 'Card', icon: <Purchase size={16} /> },
  { value: 'wallet', label: 'Digital wallet', icon: <Wallet size={16} /> },
  { value: 'transfer', label: 'Bank transfer', icon: <Currency size={16} /> },
  { value: 'delivery', label: 'Cash on delivery', icon: <Delivery size={16} /> },
];

const timeZones = [
  {
    label: 'Americas',
    options: [
      { value: 'pacific', label: 'Pacific Time' },
      { value: 'mountain', label: 'Mountain Time' },
      { value: 'central', label: 'Central Time' },
      { value: 'eastern', label: 'Eastern Time' },
    ],
  },
  {
    label: 'Europe',
    options: [
      { value: 'london', label: 'London' },
      { value: 'paris', label: 'Paris' },
      { value: 'athens', label: 'Athens' },
    ],
  },
  {
    label: 'Asia and Pacific',
    options: [
      { value: 'delhi', label: 'Delhi' },
      { value: 'tokyo', label: 'Tokyo' },
      { value: 'sydney', label: 'Sydney' },
    ],
  },
];

const plans = [
  {
    value: 'starter',
    label: 'Starter',
    icon: <User size={16} />,
    description: 'One person, three projects',
  },
  {
    value: 'team',
    label: 'Team',
    icon: <UserMultiple size={16} />,
    description: 'Up to 20 people, unlimited projects',
  },
  {
    value: 'business',
    label: 'Business',
    icon: <Enterprise size={16} />,
    description: 'Single sign-on and an audit log',
  },
];

/** A realistic width for a select on its own. */
const narrow: Decorator = (Story) => (
  <div style={{ maxWidth: '20rem' }}>
    <Story />
  </div>
);

// The plain HTML version, as it would be written by hand.
const nativeCountries = `
  <button><selectedcontent></selectedcontent></button>
  <option value="" disabled selected hidden>Choose a country</option>
  ${countries.map((c) => `<option value="${c.value}">${c.label}</option>`).join('')}`;
const nativeZones = `
  <button><selectedcontent></selectedcontent></button>
  ${timeZones
    .map(
      (g) => `<optgroup label="${g.label}">
        <legend>${g.label}</legend>
        ${g.options.map((o) => `<option value="${o.value}">${o.label}</option>`).join('')}
      </optgroup>`,
    )
    .join('')}`;
// The hidden full stop keeps the two lines apart where the browser shows them as one.
const nativePlans = `
  <button><selectedcontent></selectedcontent></button>
  ${plans
    .map(
      (p) => `<option value="${p.value}">
        <span class="pl-select-refresh__option-body">
          <span>${p.label}<span class="pl-visually-hidden">. </span></span>
          <span class="pl-select-refresh__description">${p.description}</span>
        </span>
      </option>`,
    )
    .join('')}`;

function NativeSelect({
  id,
  label,
  html,
  disabled,
}: {
  id: string;
  label: string;
  html: string;
  disabled?: boolean;
}) {
  return (
    <div className="pl-field">
      <label className="pl-field__label" htmlFor={id}>
        {label}
      </label>
      <div className="pl-select-refresh__wrap">
        <select
          className="pl-select-refresh pl-select-refresh--native"
          id={id}
          disabled={disabled}
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <span className="pl-select-refresh__eye" aria-hidden="true">
          <Icon name="chevron-down" />
        </span>
      </div>
    </div>
  );
}

const meta = {
  title: 'Proposals/Select refresh',
  component: Select,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [proposalDecorator('select-refresh')],
  args: {
    label: 'Where do you live?',
    placeholder: 'Choose a country',
    options: countries,
    size: 'lg',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    options: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Today's Select beside the proposal. Open them all. */
export const Comparison: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="sb-compare">
      <Stack gap={5}>
        <strong>Current</strong>
        <CurrentSelect label="Country" placeholder="Choose a country" options={countries} />
        <CurrentSelect label="Country" defaultValue="wales" options={countries} />
      </Stack>
      <Stack gap={5}>
        <strong>Proposed</strong>
        <Select label="Country" placeholder="Choose a country" options={countries} />
        <Select label="Country" defaultValue="wales" options={countries} />
        <Select label="Pay with" defaultValue="card" options={payments} />
        <Select label="Time zone" defaultValue="london" options={timeZones} />
        <Select label="Plan" defaultValue="team" options={plans} />
      </Stack>
      <Stack gap={5}>
        <strong>Proposed, in plain HTML</strong>
        <NativeSelect id="compare-country" label="Country" html={nativeCountries} />
        <NativeSelect id="compare-zone" label="Time zone" html={nativeZones} />
        <NativeSelect id="compare-plan" label="Plan" html={nativePlans} />
      </Stack>
    </div>
  ),
};

export const Default: Story = {
  decorators: [narrow],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Where do you live?' });
    await userEvent.click(trigger);
    const listbox = await within(document.body).findByRole('listbox');
    await userEvent.click(within(listbox).getByRole('option', { name: 'Wales' }));
    await waitFor(() => expect(trigger).toHaveTextContent('Wales'));
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
  },
};

/** The blink at a tenth of its speed, to see how it moves. Open and close it. */
export const BlinkSlowedDown: Story = {
  name: 'Blink, slowed down',
  decorators: [
    narrow,
    (Story) => (
      <div style={{ '--_select-blink-slowed': '4800ms' } as CSSProperties}>
        <Story />
      </div>
    ),
  ],
};

/** The icon is copied into the closed field with the label. Screen readers hear only the label. */
export const WithIcons: Story = {
  decorators: [narrow],
  name: 'With icons',
  args: { label: 'Pay with', placeholder: 'Choose how to pay', options: payments },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Pay with' });
    await userEvent.click(trigger);
    const option = await within(document.body).findByRole('option', { name: 'Digital wallet' });
    await userEvent.click(option);
    await waitFor(() => expect(trigger).toHaveTextContent('Digital wallet'));
    await expect(trigger.querySelector('.pl-select-refresh__option-icon svg')).toBeInTheDocument();
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
  },
};

/** Group labels are announced with the first option in each group. */
export const Grouped: Story = {
  decorators: [narrow],
  args: { label: 'Time zone', placeholder: 'Choose a time zone', options: timeZones },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Time zone' }));
    const group = await within(document.body).findByRole('group', { name: 'Europe' });
    await expect(within(group).getAllByRole('option')).toHaveLength(3);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.getByRole('combobox')).toHaveFocus());
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
  },
};

/** The second line is in the list only, and is read out as a description of the option. */
export const WithDescriptions: Story = {
  name: 'With a second line',
  decorators: [narrow],
  args: { label: 'Plan', placeholder: 'Choose a plan', options: plans },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Plan' });
    await userEvent.click(trigger);
    const option = await within(document.body).findByRole('option', { name: 'Team' });
    await expect(option).toHaveAccessibleDescription('Up to 20 people, unlimited projects');
    await userEvent.click(option);
    await waitFor(() => expect(trigger).toHaveTextContent(/^Team$/));
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
  },
};

/** A native select, no JavaScript. Where the browser can't style the list, it shows its own. */
export const PlainHtml: Story = {
  name: 'Plain HTML',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="sb-compare">
      <NativeSelect id="html-country" label="Country" html={nativeCountries} />
      <NativeSelect id="html-zone" label="Time zone" html={nativeZones} />
      <NativeSelect id="html-plan" label="Plan" html={nativePlans} />
      <NativeSelect id="html-disabled" label="Disabled" html={nativeZones} disabled />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Country' });
    await userEvent.selectOptions(select, 'wales');
    await expect(select).toHaveValue('wales');
  },
};

/** Left open, so the open list gets the accessibility check too. */
export const Open: Story = {
  decorators: [narrow],
  parameters: {
    a11y: {
      // While the list is open Radix hides the rest of the page from screen readers and keeps
      // focus in the list, so the controls this rule finds behind it can't be reached.
      config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] },
    },
  },
  args: { label: 'Time zone', defaultValue: 'london', options: timeZones },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Time zone' }));
    const listbox = await within(document.body).findByRole('listbox', { name: 'Time zone' });
    await waitFor(() =>
      expect(within(listbox).getByRole('option', { name: 'London' })).toHaveFocus(),
    );
  },
};

export const States: Story = {
  render: (args) => (
    <div className="sb-compare">
      <Select {...args} label="Empty" />
      <Select {...args} label="Chosen" defaultValue="wales" />
      <Select {...args} label="Error" error="Choose where you live" />
      <Select {...args} label="Disabled" defaultValue="wales" disabled />
    </div>
  ),
};

/** Large beside today's 36px controls, then everything at one height. */
export const BesideOtherControls: Story = {
  name: 'Beside other controls',
  render: (args) => (
    <Stack gap={6}>
      <div className="sb-compare">
        <TextInput label="Name (36px, today’s default)" />
        <Select {...args} label="Country (44px, proposed)" size="lg" />
      </div>
      <div className="sb-compare">
        <TextInput label="Name (44px)" size="lg" />
        <Select {...args} label="Country (44px)" size="lg" />
      </div>
      <Stack direction="row" gap={3}>
        <Button>Save</Button>
        <Button variant="secondary">Cancel</Button>
      </Stack>
    </Stack>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: (args) => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <div className="sb-compare">
            <Select {...args} label="Empty" />
            <Select {...args} label="Chosen" defaultValue="wales" />
            <NativeSelect id={`surface-${s}`} label="Plain HTML" html={nativeCountries} />
          </div>
        </div>
      ))}
    </Stack>
  ),
};
