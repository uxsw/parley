import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor, within } from 'storybook/test';
import { Archive, Copy, Edit, TrashCan } from '@carbon/icons-react';
import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Stack/Stack';
import { Menu } from './Menu';

const rename = fn();

const actions = [
  { items: [{ label: 'Rename', onSelect: rename }, { label: 'Duplicate' }, { label: 'Archive' }] },
  { items: [{ label: 'Delete project', variant: 'danger' as const }] },
];

const page = within(document.body);
const gone = () => waitFor(() => expect(page.queryByRole('menu')).toBeNull());

const meta = {
  title: 'Components/Menu',
  component: Menu,
  args: {
    trigger: (
      <Button variant="secondary" iconEnd={<Icon name="chevron-down" />}>
        Actions
      </Button>
    ),
    items: actions,
    size: 'md',
    align: 'start',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    align: { control: 'inline-radio', options: ['start', 'end'] },
    trigger: { control: false },
    items: { control: false },
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DefaultTest: Story = {
  // Storybook runs play as soon as a story opens, so this copy is only for npm test.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    rename.mockClear();
    const button = canvas.getByRole('button', { name: 'Actions' });
    await userEvent.click(button);
    const menu = await page.findByRole('menu', { name: 'Actions' });
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(within(menu).getByRole('menuitem', { name: 'Rename' }));
    await expect(rename).toHaveBeenCalledOnce();
    await gone();
    await expect(button).toHaveFocus();
  },
};

/** For the actions on one thing among many, such as a row in a table. Name the thing. */
export const IconButton: Story = {
  name: 'From an icon button',
  args: {
    size: 'sm',
    trigger: (
      <Button
        variant="tertiary"
        size="sm"
        iconStart={<Icon name="more" />}
        aria-label="More actions for Annual report"
      />
    ),
  },
};

/** Every item has an icon, or none do. */
export const WithIcons: Story = {
  name: 'With icons',
  args: {
    items: [
      {
        items: [
          { label: 'Rename', icon: <Edit size={16} /> },
          { label: 'Duplicate', icon: <Copy size={16} /> },
          { label: 'Archive', icon: <Archive size={16} /> },
        ],
      },
      { items: [{ label: 'Delete project', icon: <TrashCan size={16} />, variant: 'danger' }] },
    ],
  },
};

/** Links go to a page, and can be opened in a new tab. They can sit beside actions. */
export const WithLinks: Story = {
  name: 'With links',
  args: {
    trigger: (
      <Button variant="tertiary" iconEnd={<Icon name="chevron-down" />}>
        Jo Bloggs
      </Button>
    ),
    items: [
      {
        items: [
          { label: 'Your profile', href: '#profile' },
          { label: 'Settings', href: '#settings' },
        ],
      },
      { items: [{ label: 'Sign out' }] },
    ],
  },
};

function DeleteProject() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Menu
        trigger={
          <Button variant="secondary" iconEnd={<Icon name="chevron-down" />}>
            Actions
          </Button>
        }
        items={[
          { items: [{ label: 'Rename' }, { label: 'Duplicate' }] },
          {
            items: [{ label: 'Delete project', variant: 'danger', onSelect: () => setOpen(true) }],
          },
        ]}
      />
      <Dialog
        open={open}
        onClose={close}
        role="alertdialog"
        size="sm"
        title="Delete this project?"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep project
            </Button>
            <Button variant="danger" onClick={close}>
              Delete project
            </Button>
          </>
        }
      >
        <p>Its files and history are deleted for everyone. You can’t undo this.</p>
      </Dialog>
    </>
  );
}

/** Deleting asks first. When the dialog closes, focus goes back to the menu’s button. */
export const OpensADialog: Story = {
  name: 'Opening a dialog',
  parameters: { controls: { disable: true } },
  render: () => <DeleteProject />,
};

export const OpensADialogTest: Story = {
  ...OpensADialog,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Actions' });
    await userEvent.click(button);
    await userEvent.click(await page.findByRole('menuitem', { name: 'Delete project' }));
    const dialog = await page.findByRole('alertdialog', { name: 'Delete this project?' });
    const keep = within(dialog).getByRole('button', { name: 'Keep project' });
    await waitFor(() => expect(keep).toHaveFocus());
    await userEvent.click(keep);
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(button).toHaveFocus();
  },
};

/** Usually, leave out what people can't do. The arrow keys skip a disabled item. */
export const DisabledItem: Story = {
  name: 'With a disabled item',
  args: {
    items: [{ label: 'Rename' }, { label: 'Duplicate', disabled: true }, { label: 'Archive' }],
  },
};

/** Left open, so the open menu gets the accessibility check too. */
export const Open: Story = {
  tags: ['!autodocs'],
  parameters: {
    a11y: {
      // While the menu is open Radix hides the rest of the page from screen readers and keeps
      // focus in the menu, so the controls this rule finds behind it can't be reached.
      config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] },
    },
  },
  args: {
    items: [
      { items: [{ label: 'Rename' }, { label: 'Duplicate', disabled: true }] },
      { items: [{ label: 'Delete project', variant: 'danger' }] },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Actions' }).focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(page.getByRole('menuitem', { name: 'Rename' })).toHaveFocus());
  },
};

/** Medium is the default. Match the size of the button that opens it. */
export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Menu
        {...args}
        size="sm"
        trigger={
          <Button variant="secondary" size="sm" iconEnd={<Icon name="chevron-down" />}>
            Small
          </Button>
        }
      />
      <Menu
        {...args}
        trigger={
          <Button variant="secondary" iconEnd={<Icon name="chevron-down" />}>
            Medium
          </Button>
        }
      />
    </Stack>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: (args) => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Menu {...args} />
        </div>
      ))}
    </Stack>
  ),
};
