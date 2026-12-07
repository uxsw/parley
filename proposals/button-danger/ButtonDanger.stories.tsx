import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';
import { expect, waitFor, within } from 'storybook/test';
import { TrashCan } from '@carbon/icons-react';
import { Button as CurrentButton, Dialog, Stack } from '../../src';
import { proposalDecorator } from '../../src/stories/proposal';
import { Button } from './Button';
import './_button-danger.scss';

const meta = {
  title: 'Proposals/Button danger variant',
  component: Button,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [proposalDecorator('button-danger')],
  args: { children: 'Withdraw application', variant: 'danger' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

function Confirm({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack gap={3}>
      <strong>{title}</strong>
      <div className="pl-stack pl-stack--gap-4">
        <p>LIC-20481 will be closed and the applicant told by email. You can’t undo this.</p>
        <Stack direction="row" gap={3}>
          {children}
        </Stack>
      </div>
    </Stack>
  );
}

/** Today's destructive confirm next to the proposal. */
export const Comparison: Story = {
  render: () => (
    <div className="sb-compare">
      <Confirm title="Current: primary">
        <CurrentButton>Withdraw</CurrentButton>
        <CurrentButton variant="secondary">Cancel</CurrentButton>
      </Confirm>
      <Confirm title="Proposed: danger">
        <Button variant="danger">Withdraw</Button>
        <Button variant="secondary">Cancel</Button>
      </Confirm>
    </div>
  ),
};

export const Danger: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap={3}>
      <Button {...args} size="sm">
        Delete
      </Button>
      <Button {...args} size="md">
        Delete
      </Button>
      <Button {...args} size="lg">
        Delete
      </Button>
    </Stack>
  ),
};

export const WithIcon: Story = {
  name: 'With icon',
  render: (args) => (
    <Button {...args} iconStart={<TrashCan />}>
      Delete draft
    </Button>
  ),
};

/** Disabled looks like every other disabled button: the danger colour only shows when usable. */
export const Disabled: Story = {
  args: { disabled: true },
};

/** Every surface, to check the label and boundary on each. */
export const OnEverySurface: Story = {
  name: 'On every surface',
  render: (args) => (
    <Stack gap={3}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Stack direction="row" gap={3}>
            <Button {...args}>Withdraw</Button>
            <Button variant="secondary">Cancel</Button>
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};

function WithdrawDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <CurrentButton variant="tertiary" onClick={() => setOpen(true)}>
        Withdraw
      </CurrentButton>
      <Dialog
        open={open}
        onClose={close}
        title="Withdraw this application?"
        size="sm"
        footer={
          <Stack direction="row" gap={3}>
            <Button variant="danger" onClick={close}>
              Withdraw
            </Button>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
          </Stack>
        }
      >
        <p>LIC-20481 will be closed and the applicant told by email. You can’t undo this.</p>
      </Dialog>
    </>
  );
}

/** Where it is meant to be used: the button that confirms, inside the dialog that warns. */
export const InADialog: Story = {
  name: 'In a dialog',
  render: () => <WithdrawDemo />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Withdraw' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('dialog', { name: 'Withdraw this application?' });
    const confirm = within(dialog).getByRole('button', { name: 'Withdraw' });
    await expect(confirm).toHaveClass('pl-button--danger');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
};
