import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { useState, type FormEvent } from 'react';
import { Alert } from '../Alert/Alert';
import { Button } from '../Button/Button';
import { Select } from '../Select/Select';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';
import { Dialog, type DialogProps } from './Dialog';

function DeleteDraft(props: Partial<DialogProps>) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Delete draft
      </Button>
      <Dialog
        role="alertdialog"
        title="Delete this draft?"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep draft
            </Button>
            <Button variant="danger" onClick={close}>
              Delete draft
            </Button>
          </>
        }
        {...props}
        open={open}
        onClose={close}
      >
        <p>You can’t undo this. The draft and its attachments will be removed.</p>
      </Dialog>
    </>
  );
}

function OpenDialog(props: Omit<DialogProps, 'open' | 'onClose'>) {
  const [open, setOpen] = useState(true);
  return <Dialog {...props} open={open} onClose={() => setOpen(false)} />;
}

// These load already open, so the docs page shows each in a frame of its own.
const openOnLoad = {
  controls: { disable: true },
  docs: { story: { inline: false, height: '26rem' } },
};

// Storybook runs a story's play function as soon as you open it, so a test that opens and closes the
// dialog would do it in front of you. Those tests are on copies that only `npm test` sees. Their tags
// have to be written out on each one: Storybook reads them without running the file.

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: { open: false, onClose: () => {}, title: 'Delete this draft?', size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A decision that is hard to undo. Focus starts on the safe choice. */
export const Default: Story = {
  render: (args) => <DeleteDraft size={args.size} title={args.title} />,
};

export const DefaultTest: Story = {
  ...Default,
  tags: ['!dev', '!autodocs'],
  // Opens as a modal with focus on the safe choice, closes from the close button, and returns focus.
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Delete draft' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('alertdialog', { name: 'Delete this draft?' });
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(dialog).toHaveAccessibleDescription(/You can’t undo this/);
    await expect(within(dialog).getByRole('button', { name: 'Keep draft' })).toHaveFocus();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
};

function EditFile() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const save = (event: FormEvent) => {
    event.preventDefault();
    close();
  };
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Edit file details
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Edit file details"
        closeOnBackdrop={false}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" form="edit-file">
              Save changes
            </Button>
          </>
        }
      >
        <Stack as="form" id="edit-file" onSubmit={save}>
          <TextInput label="File name" autoFocus defaultValue="Annual report.pdf" />
          <Select
            label="Folder"
            defaultValue="reports"
            options={[
              { value: 'reports', label: 'Reports' },
              { value: 'finance', label: 'Finance' },
              { value: 'archive', label: 'Archive' },
            ]}
          />
        </Stack>
      </Dialog>
    </>
  );
}

/** The button in the footer submits the form in the body. A click outside can't lose what was typed. */
export const WithForm: Story = {
  name: 'With a form',
  parameters: { controls: { disable: true } },
  render: () => <EditFile />,
};

export const WithFormTest: Story = {
  ...WithForm,
  tags: ['!dev', '!autodocs'],
  // The list opens inside the dialog, so it can be seen and used.
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Edit file details' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('dialog', { name: 'Edit file details' });
    await expect(within(dialog).getByRole('textbox', { name: 'File name' })).toHaveFocus();
    await userEvent.click(within(dialog).getByRole('combobox', { name: 'Folder' }));
    await userEvent.click(await within(dialog).findByRole('option', { name: 'Finance' }));
    await waitFor(() =>
      expect(within(dialog).getByRole('combobox', { name: 'Folder' })).toHaveTextContent('Finance'),
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
};

function PublishReport() {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const close = () => setOpen(false);
  const publish = () => {
    if (saving) return;
    setSaving(true);
    setFailed(false);
    // Stands in for a request to your server, which fails here.
    setTimeout(() => {
      setSaving(false);
      setFailed(true);
    }, 1000);
  };
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Publish report
      </Button>
      <Dialog
        open={open}
        onClose={close}
        busy={saving}
        title="Publish this report?"
        footer={
          <>
            <Button
              variant="secondary"
              aria-disabled={saving || undefined}
              onClick={() => !saving && close()}
            >
              Cancel
            </Button>
            <Button aria-disabled={saving || undefined} onClick={publish}>
              {saving ? 'Publishing…' : 'Publish report'}
            </Button>
          </>
        }
      >
        <p>Everyone in your organisation will be able to read it.</p>
        {failed && (
          <Alert variant="danger" live="polite">
            The report wasn’t published. Try again.
          </Alert>
        )}
      </Dialog>
    </>
  );
}

/** While `busy` is true nothing closes the dialog, so people find out whether it worked. */
export const Saving: Story = {
  parameters: { controls: { disable: true } },
  render: () => <PublishReport />,
};

export const SavingTest: Story = {
  ...Saving,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Publish report' }));
    const dialog = await canvas.findByRole('dialog', { name: 'Publish this report?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Publish report' }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await expect(dialog).toHaveAttribute('open');
    await within(dialog).findByText(/wasn’t published/, undefined, { timeout: 3000 });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
  },
};

/** Only the body scrolls. The title, close button and actions stay in view. */
export const LongContent: Story = {
  name: 'Long content',
  parameters: openOnLoad,
  render: () => (
    <OpenDialog
      title="Terms of use"
      footer={
        <>
          <Button variant="secondary">Decline</Button>
          <Button>Accept terms</Button>
        </>
      }
    >
      {Array.from({ length: 24 }, (_, i) => (
        <p key={i}>
          {i + 1}. You keep the rights to everything you upload. We only use it to run the service,
          and we delete it when you close your account.
        </p>
      ))}
    </OpenDialog>
  ),
  play: async ({ canvas }) => {
    const dialog = await canvas.findByRole('dialog', { name: 'Terms of use' });
    const body = await within(dialog).findByRole('group', { name: 'Terms of use' });
    body.scrollTop = body.scrollHeight;
    await expect(dialog.scrollTop).toBe(0);
    await waitFor(() =>
      expect(within(dialog).getByRole('button', { name: 'Close' })).toBeVisible(),
    );
    body.scrollTop = 0;
  },
};

const review = (size: DialogProps['size']): Story => ({
  parameters: openOnLoad,
  render: () => (
    <OpenDialog
      size={size}
      title="Your session will end soon"
      footer={
        <>
          <Button variant="secondary">Sign out</Button>
          <Button>Stay signed in</Button>
        </>
      }
    >
      <p>You’ve been inactive for 25 minutes. Stay signed in to keep your answers.</p>
    </OpenDialog>
  ),
});

export const Small: Story = review('sm');
export const Medium: Story = review('md');
/** Fills the screen on phones. */
export const Large: Story = review('lg');

/** A dialog is always on the default surface, whatever opened it. */
export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <Stack key={surface} direction="row" className="sb-surface" data-surface={surface}>
          <DeleteDraft />
        </Stack>
      ))}
    </Stack>
  ),
};

export const OnEverySurfaceTest: Story = {
  ...OnEverySurface,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('button', { name: 'Delete draft' })[2]);
    const dialog = await canvas.findByRole('alertdialog', { name: 'Delete this draft?' });
    await expect(dialog).toHaveAttribute('data-surface', 'default');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Keep draft' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
  },
};
