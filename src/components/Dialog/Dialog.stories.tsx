import type { Meta, StoryObj } from '@storybook/react-vite';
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
      <Button onClick={() => setOpen(true)}>{props.trigger}</Button>
      <Dialog
        title="Delete this draft?"
        footer={
          <Stack direction="row" gap={3}>
            <Button onClick={close}>Delete draft</Button>
            <Button variant="secondary" onClick={close}>
              Cancel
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
        <TextInput label="File name" defaultValue="Annual report.pdf" />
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
