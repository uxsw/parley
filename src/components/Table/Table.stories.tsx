import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Link } from '../Link/Link';
import { Menu } from '../Menu/Menu';
import { Select } from '../Select/Select';
import { Stack } from '../Stack/Stack';
import { Table, TableCell, TableHeader } from './Table';

const plans = (
  <>
    <thead>
      <tr>
        <TableHeader>Plan</TableHeader>
        <TableHeader>Best for</TableHeader>
        <TableHeader>Support</TableHeader>
      </tr>
    </thead>
    <tbody>
      <tr>
        <TableHeader scope="row">Starter</TableHeader>
        <TableCell>One person trying things out</TableCell>
        <TableCell>Help pages</TableCell>
      </tr>
      <tr>
        <TableHeader scope="row">Team</TableHeader>
        <TableCell>Up to 20 people on shared projects</TableCell>
        <TableCell>Email, within a day</TableCell>
      </tr>
      <tr>
        <TableHeader scope="row">Company</TableHeader>
        <TableCell>Several teams, with their own rules about who sees what</TableCell>
        <TableCell>Phone, at any time</TableCell>
      </tr>
    </tbody>
  </>
);

const meta = {
  title: 'Components/Table',
  component: Table,
  subcomponents: { TableHeader, TableCell },
  args: { caption: 'What each plan includes', children: plans },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const invoices = [
  { id: 'INV-2043', customer: 'Harbour Coffee', due: '14 January 2027', amount: '1,250.00' },
  { id: 'INV-2042', customer: 'Northside Dental', due: '9 January 2027', amount: '86.50' },
  { id: 'INV-2041', customer: 'Okafor and Daughters', due: '2 January 2027', amount: '12,400.00' },
];

/** Numbers line up at the end of their column, so the biggest is easy to spot. */
export const Numbers: Story = {
  name: 'With numbers',
  args: {
    caption: 'Unpaid invoices',
    children: (
      <>
        <thead>
          <tr>
            <TableHeader>Invoice</TableHeader>
            <TableHeader>Customer</TableHeader>
            <TableHeader>Due</TableHeader>
            <TableHeader numeric>Amount (£)</TableHeader>
          </tr>
        </thead>
        <tbody>
          {invoices.map(({ id, customer, due, amount }) => (
            <tr key={id}>
              <TableHeader scope="row">{id}</TableHeader>
              <TableCell>{customer}</TableCell>
              <TableCell>{due}</TableCell>
              <TableCell numeric>{amount}</TableCell>
            </tr>
          ))}
        </tbody>
      </>
    ),
  },
};

const withActions = (
  <>
    <thead>
      <tr>
        <TableHeader>Invoice</TableHeader>
        <TableHeader>Customer</TableHeader>
        <TableHeader numeric>Amount (£)</TableHeader>
        <TableHeader>Actions</TableHeader>
      </tr>
    </thead>
    <tbody>
      {invoices.map(({ id, customer, amount }) => (
        <tr key={id}>
          <TableHeader scope="row">
            <Link href={`#${id}`}>{id}</Link>
          </TableHeader>
          <TableCell>{customer}</TableCell>
          <TableCell numeric>{amount}</TableCell>
          <TableCell>
            <Button size="sm" variant="tertiary">
              Send reminder<span className="pl-visually-hidden"> for {id}</span>
            </Button>
          </TableCell>
        </tr>
      ))}
    </tbody>
  </>
);

/** Rows with something to press are tinted under the pointer. */
export const Actions: Story = {
  name: 'With links and buttons',
  args: { caption: 'Unpaid invoices', children: withActions },
};

/** More than two actions go in a menu. */
export const WithMenu: Story = {
  name: 'With a menu in each row',
  args: {
    caption: 'Files',
    children: (
      <>
        <thead>
          <tr>
            <TableHeader>Name</TableHeader>
            <TableHeader numeric>Size (MB)</TableHeader>
            <TableHeader>
              <span className="pl-visually-hidden">Actions</span>
            </TableHeader>
          </tr>
        </thead>
        <tbody>
          {[
            ['Annual report', '4.2'],
            ['Budget', '0.3'],
          ].map(([name, size]) => (
            <tr key={name}>
              <TableHeader scope="row">{name}</TableHeader>
              <TableCell numeric>{size}</TableCell>
              <TableCell>
                <Menu
                  size="sm"
                  align="end"
                  trigger={
                    <Button
                      size="sm"
                      variant="tertiary"
                      iconStart={<Icon name="more" />}
                      aria-label={`More actions for ${name}`}
                    />
                  }
                  items={[{ label: 'Rename' }, { label: 'Duplicate' }, { label: 'Download' }]}
                />
              </TableCell>
            </tr>
          ))}
        </tbody>
      </>
    ),
  },
};

/** The heading already says what the table shows, so its caption is only for screen readers. */
export const HiddenCaption: Story = {
  name: 'With a hidden caption',
  args: { hideCaption: true },
  render: (args) => (
    <Stack>
      <h2>What each plan includes</h2>
      <Table {...args} />
    </Stack>
  ),
};

const narrow = [
  (Story: () => React.ReactNode) => (
    <div style={{ maxWidth: '18rem' }}>
      <Story />
    </div>
  ),
];

/** With no room for every column, the table scrolls in its own box. The caption wraps to fit what people see. */
export const Narrow: Story = {
  name: 'In a narrow space',
  decorators: narrow,
  args: {
    caption: 'What each plan includes, and how quickly you can expect an answer from us',
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Table caption={`Invoices on ${surface}`}>{withActions}</Table>
        </div>
      ))}
    </Stack>
  ),
};

const hidden = ['!dev', '!autodocs'];
const boxIn = (element: HTMLElement) => element.querySelector<HTMLElement>('.pl-table')!;

/** With room for everything, there's no extra stop for the Tab key. */
export const TestFits: Story = {
  tags: hidden,
  play: async ({ canvas, canvasElement }) => {
    const box = boxIn(canvasElement);
    await expect(canvas.getByRole('table', { name: 'What each plan includes' })).toBeVisible();
    await waitFor(() => expect(box).not.toHaveAttribute('tabindex'));
    await expect(box).not.toHaveAttribute('role');
    await expect(canvas.getByRole('rowheader', { name: 'Team' })).toBeVisible();
    await expect(canvas.getAllByRole('columnheader')).toHaveLength(3);
  },
};

/** Too wide for its box, the table scrolls and never stretches what it's in. The caption fits. */
export const TestScrolls: Story = {
  ...Narrow,
  tags: hidden,
  play: async ({ canvas, canvasElement }) => {
    const box = boxIn(canvasElement);
    await expect(box.scrollWidth).toBeGreaterThan(box.clientWidth);
    await expect(box.offsetWidth).toBe(box.parentElement!.clientWidth);
    await waitFor(() => expect(box).toHaveAttribute('tabindex', '0'));
    await expect(canvas.getByRole('group', { name: /What each plan includes/ })).toBe(box);

    const caption = canvasElement.querySelector('.pl-table__caption-text')!;
    await expect(caption.getBoundingClientRect().right).toBeLessThan(
      box.getBoundingClientRect().right,
    );
  },
};

/** A web address in the caption wraps, so a table that fits doesn't scroll. */
export const TestLongCaption: Story = {
  tags: hidden,
  decorators: narrow,
  args: {
    caption: 'https://example.com/a/very/long/address/without_any_spaces_or_hyphens_in_it',
    children: (
      <tbody>
        <tr>
          <TableHeader scope="row">Home</TableHeader>
          <TableCell>None</TableCell>
        </tr>
      </tbody>
    ),
  },
  play: async ({ canvasElement }) => {
    const box = boxIn(canvasElement);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  },
};

/** Only rows with a link or quiet button are tinted. A Select would be too faint on the tint. */
export const TestTint: Story = {
  tags: hidden,
  args: {
    children: (
      <tbody>
        <tr>
          <TableHeader scope="row">
            <Link href="#ada">Ada</Link>
          </TableHeader>
          <TableCell>Admin</TableCell>
        </tr>
        <tr>
          <TableHeader scope="row">Grace</TableHeader>
          <TableCell>
            <Select
              label="Role for Grace"
              size="sm"
              options={[
                { value: 'admin', label: 'Admin' },
                { value: 'editor', label: 'Editor' },
              ]}
              defaultValue="admin"
            />
          </TableCell>
        </tr>
      </tbody>
    ),
  },
  play: async ({ canvas }) => {
    const none = 'rgba(0, 0, 0, 0)';
    const link = canvas.getByRole('link', { name: 'Ada' });
    link.focus();
    await waitFor(() =>
      expect(getComputedStyle(link.closest('tr')!).backgroundColor).not.toBe(none),
    );

    const select = canvas.getByRole('combobox', { name: 'Role for Grace' });
    select.focus();
    await waitFor(() => expect(getComputedStyle(link.closest('tr')!).backgroundColor).toBe(none));
    await expect(getComputedStyle(select.closest('tr')!).backgroundColor).toBe(none);
  },
};

/** With a little less room than it would like, text wraps and nothing scrolls. */
export const TestWraps: Story = {
  tags: hidden,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '30rem' }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const box = boxIn(canvasElement);
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
    await waitFor(() => expect(box).not.toHaveAttribute('tabindex'));
  },
};

/** In a flexible layout, a wide table doesn't push the page sideways. */
export const TestInFlexibleLayout: Story = {
  tags: hidden,
  decorators: narrow,
  render: (args) => (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1 }}>
        <Table {...args} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const row = boxIn(canvasElement).parentElement!.parentElement!;
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
  },
};

/** A row with a small button in it is the same height as one without. */
export const TestRowHeights: Story = {
  tags: hidden,
  args: {
    children: (
      <>
        <thead>
          <tr>
            <TableHeader>Name</TableHeader>
            <TableHeader>Actions</TableHeader>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TableHeader scope="row">Words only</TableHeader>
            <TableCell>None</TableCell>
          </tr>
          <tr>
            <TableHeader scope="row">Button</TableHeader>
            <TableCell>
              <Button size="sm" variant="tertiary">
                Cancel
              </Button>
            </TableCell>
          </tr>
          <tr>
            <TableHeader scope="row">Icon</TableHeader>
            <TableCell>
              <Button
                size="sm"
                variant="tertiary"
                iconStart={<Icon name="more" />}
                aria-label="More"
              />
            </TableCell>
          </tr>
        </tbody>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const heights = [...canvasElement.querySelectorAll('tbody tr')].map((row) =>
      Math.round(row.getBoundingClientRect().height),
    );
    await expect(new Set(heights).size).toBe(1);
    await expect(heights[0]).toBeGreaterThanOrEqual(44);
    await expect(heights[0]).toBeLessThanOrEqual(45);
  },
};

/** Columns run the way the text does, and numbers still line up at the end. */
export const TestRightToLeft: Story = {
  ...Numbers,
  tags: hidden,
  render: (args) => (
    <div dir="rtl">
      <Table {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const [first, , , last] = canvas.getAllByRole('columnheader');
    await expect(first.getBoundingClientRect().left).toBeGreaterThan(
      last.getBoundingClientRect().left,
    );
    await expect(getComputedStyle(last).textAlign).toBe('end');
  },
};
