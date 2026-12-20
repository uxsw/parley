import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor, within } from 'storybook/test';
import { Search } from '@carbon/icons-react';
import { Stack } from '../../src';
import { proposalDecorator } from '../../src/stories/proposal';
import { Combobox } from './Combobox';
import '../select-refresh/_select-refresh.scss';
import './_combobox.scss';

const countries = (
  'Argentina,Australia,Austria,Belgium,Brazil,Canada,Chile,China,Colombia,Costa Rica,Côte d’Ivoire,' +
  'Croatia,Cyprus,Czechia,Denmark,Egypt,Estonia,Finland,France,Germany,Ghana,Greece,Hungary,Iceland,' +
  'India,Indonesia,Ireland,Israel,Italy,Jamaica,Japan,Kenya,Latvia,Lithuania,Luxembourg,Malaysia,' +
  'Malta,Mexico,Morocco,Netherlands,New Zealand,Nigeria,Norway,Pakistan,Peru,Philippines,Poland,' +
  'Portugal,Romania,Singapore,Slovakia,Slovenia,South Africa,South Korea,Spain,Sweden,Switzerland,' +
  'Thailand,Türkiye,Ukraine,United Arab Emirates,United Kingdom,United States,Uruguay,Vietnam'
)
  .split(',')
  .map((label) => ({ value: label.toLowerCase().replace(/[^a-z]+/g, '-'), label }));

const people = [
  {
    label: 'Design',
    options: [
      { value: 'amara', label: 'Amara Osei', description: 'Product designer' },
      { value: 'jonas', label: 'Jonas Lind', description: 'Content designer' },
    ],
  },
  {
    label: 'Engineering',
    options: [
      { value: 'mei', label: 'Mei Tanaka', description: 'Front-end engineer' },
      { value: 'ravi', label: 'Ravi Menon', description: 'Platform engineer' },
      { value: 'lina', label: 'Lina Haddad', description: 'On leave', disabled: true },
    ],
  },
];

/** Nested, because the field and list use the refreshed Select's styles as well as their own. */
const both: Decorator = (Story) => (
  <div data-proposal="select-refresh">
    <Story />
  </div>
);
const narrow: Decorator = (Story) => (
  <div style={{ maxWidth: '20rem' }}>
    <Story />
  </div>
);

const meta = {
  title: 'Proposals/Combobox',
  component: Combobox,
  tags: ['proposal'],
  decorators: [proposalDecorator('combobox'), both],
  args: {
    label: 'Country',
    placeholder: 'Search countries',
    options: countries,
    icon: <Search size={16} />,
    size: 'lg',
    onValueChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    options: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Type to filter. Accents and capitals don't matter: try "cote". */
export const Default: Story = {
  decorators: [narrow],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole<HTMLInputElement>('combobox', { name: 'Country' });
    await userEvent.type(input, 'uni');
    const listbox = await within(document.body).findByRole('listbox', { name: 'Country' });
    await expect(within(listbox).getAllByRole('option')).toHaveLength(3);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(input).toHaveValue('United Kingdom');
    await expect(args.onValueChange).toHaveBeenCalledWith('united-kingdom');
    // Typing again replaces the choice.
    await waitFor(() => expect(input.selectionEnd).toBe('United Kingdom'.length));
    await expect(input.selectionStart).toBe(0);
    await userEvent.keyboard('cote');
    await within(document.body).findByRole('option', { name: 'Côte d’Ivoire' });
    await userEvent.keyboard('{Escape}');
    await expect(input).toHaveValue('United Kingdom');
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
  },
};

/** Grouped, with a second line. Someone who can't be chosen is skipped by the arrow keys. */
export const GroupedWithDescriptions: Story = {
  name: 'Grouped, with a second line',
  decorators: [narrow],
  args: { label: 'Assign to', placeholder: 'Search people', options: people },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Assign to' });
    await userEvent.type(input, 'li');
    const group = await within(document.body).findByRole('group', { name: 'Engineering' });
    await expect(within(group).getByRole('option', { name: 'Lina Haddad' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await expect(
      within(document.body).getByRole('option', { name: 'Jonas Lind' }),
    ).toHaveAccessibleDescription('Content designer');
    await userEvent.keyboard('{Enter}');
    await expect(input).toHaveValue('Jonas Lind');
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
  },
};

/** Left open on a search with no matches. Leaving the field goes back to the last choice. */
export const NothingMatches: Story = {
  name: 'Nothing matches',
  decorators: [narrow],
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: 'Country' }), 'atlantis');
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent('Nothing matches “atlantis”'),
    );
  },
};

/** Left open, so the open list gets the accessibility check. */
export const Open: Story = {
  decorators: [narrow],
  args: { defaultValue: 'france' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' });
    await userEvent.click(input);
    const option = await within(document.body).findByRole('option', { name: 'France' });
    await expect(input).toHaveAttribute('aria-activedescendant', option.id);
    // The list has scrolled to the current choice.
    await waitFor(() => expect(option.parentElement?.scrollTop).toBeGreaterThan(0));
  },
};

export const States: Story = {
  render: (args) => (
    <div className="sb-compare">
      <Combobox {...args} label="Empty" />
      <Combobox {...args} label="Chosen" defaultValue="france" />
      <Combobox {...args} label="Error" error="Choose a country" />
      <Combobox {...args} label="Disabled" defaultValue="france" disabled />
    </div>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: (args) => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Combobox {...args} />
        </div>
      ))}
    </Stack>
  ),
};
