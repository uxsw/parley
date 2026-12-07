import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Select } from './Select';

const countries = [
  { value: 'england', label: 'England' },
  { value: 'scotland', label: 'Scotland' },
  { value: 'wales', label: 'Wales' },
  { value: 'northern-ireland', label: 'Northern Ireland' },
  { value: 'elsewhere', label: 'Somewhere else', disabled: false },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  args: {
    label: 'Where do you live?',
    placeholder: 'Choose a country',
    options: countries,
    size: 'md',
    disabled: false,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    options: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '20rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Opens a labelled listbox, chooses an option and shows it in the trigger.
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Where do you live?' });
    await userEvent.click(trigger);
    const listbox = await within(document.body).findByRole('listbox');
    await userEvent.click(within(listbox).getByRole('option', { name: 'Wales' }));
    await waitFor(() => expect(trigger).toHaveTextContent('Wales'));
  },
};

export const WithValue: Story = { name: 'With a value', args: { defaultValue: 'wales' } };

export const WithHintAndError: Story = {
  name: 'With a hint and an error',
  args: { hint: 'Where you live most of the time', error: 'Select where you live' },
};

export const Disabled: Story = { args: { defaultValue: 'england', disabled: true } };

export const NativeHtml: Story = {
  name: 'Plain HTML (native select)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="pl-field">
      <label className="pl-field__label" htmlFor="native-country">
        Where do you live?
      </label>
      <div className="pl-select__wrap">
        <select className="pl-select" id="native-country" defaultValue="">
          <option value="" disabled>
            Choose a country
          </option>
          {countries.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" />
      </div>
    </div>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Select label="Where do you live?" placeholder="Choose a country" options={countries} />
        </div>
      ))}
    </Stack>
  ),
};
