import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';
import { Dialog, type DialogProps } from './Dialog';

function DialogDemo(props: Partial<DialogProps> & { trigger: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {props.trigger}
      </Button>
      <Dialog
        title="Delete this draft?"
        footer={
          <Stack direction="row" gap={3}>
            <Button variant="danger" onClick={close}>
              Delete draft
            </Button>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep draft
            </Button>
          </Stack>
        }
        {...props}
        open={open}
        onClose={close}
      >
        {props.children ?? (
          <p>You can’t undo this. The draft and its attachments will be removed.</p>
        )}
      </Dialog>
    </>
  );
}

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: { open: false, onClose: () => {}, title: 'Delete this draft?', size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <DialogDemo trigger="Delete draft" size={args.size} title={args.title} />,
  // Opens as a modal with focus on the safe choice, closes from the close button, and returns focus.
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Delete draft' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('dialog', { name: 'Delete this draft?' });
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(within(dialog).getByRole('button', { name: 'Keep draft' })).toHaveFocus();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
};

export const WithForm: Story = {
  name: 'With a form',
  render: () => (
    <DialogDemo
      trigger="Rename file"
      title="Rename file"
      size="sm"
      closeOnBackdrop={false}
      footer={null}
    >
      <form method="dialog" className="pl-stack">
        <TextInput label="File name" autoFocus defaultValue="Annual report.pdf" />
        <Stack direction="row" gap={3}>
          <Button type="submit">Save</Button>
        </Stack>
      </form>
    </DialogDemo>
  ),
};

export const OpenOnLoad: Story = {
  name: 'Open (for review)',
  render: () => (
    <Dialog open onClose={() => {}} title="Your session will end soon">
      <p>You’ve been inactive for 25 minutes. Save your answers to keep them.</p>
    </Dialog>
  ),
};
