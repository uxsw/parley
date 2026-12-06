import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Button, Stack } from '../../src';
import { CloseIcon } from '../../src/stories/icons';
import { proposalDecorator } from '../../src/stories/proposal';
import contract from './contract.json';
import carbon from './generated/carbon.svg?url&no-inline';
import { Icon, IconSprite, type IconName } from './Icon';
import './_icon-set.scss';

const meta = {
  title: 'Proposals/Icon set',
  component: Icon,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [proposalDecorator('icon-set')],
  args: { name: 'close' },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

const roles = Object.keys(contract.roles) as IconName[];

function Examples() {
  return (
    <Stack gap={4}>
      <Stack direction="row" gap={4}>
        {roles.map((role) => (
          <Icon key={role} name={role} size="md" />
        ))}
      </Stack>
      <Stack direction="row" gap={3}>
        <Button variant="secondary" iconEnd={<Icon name="external-link" />}>
          Open guidance
        </Button>
        <Button variant="tertiary" iconStart={<Icon name="close" />} aria-label="Close" />
      </Stack>
    </Stack>
  );
}

/** The same contract and components, drawn from two sets. Lucide is the proposed default. */
export const Comparison: Story = {
  render: () => (
    <div className="sb-compare">
      <Stack gap={3}>
        <strong>Lucide (default)</strong>
        <Examples />
      </Stack>
      <Stack gap={3}>
        <strong>Carbon</strong>
        <IconSprite href={carbon}>
          <Examples />
        </IconSprite>
      </Stack>
    </div>
  ),
};

export const Default: Story = {};

/** Every role in the contract, what it means and which components use it. */
export const Contract: Story = {
  render: () => (
    <table className="sb-table">
      <thead>
        <tr>
          <th>Role</th>
          <th>Lucide</th>
          <th>Carbon</th>
          <th>Meaning</th>
          <th>Used by</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(contract.roles).map(([role, { description, usedBy }]) => (
          <tr key={role}>
            <td>
              <code>{role}</code>
            </td>
            <td>
              <Icon name={role as IconName} size="md" />
            </td>
            <td>
              <IconSprite href={carbon}>
                <Icon name={role as IconName} size="md" />
              </IconSprite>
            </td>
            <td>{description}</td>
            <td>{usedBy.join(', ')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

/** inherit follows the text size; sm, md and lg are fixed. Carbon uses its 16px drawings at sm. */
export const Sizes: Story = {
  render: (args) => (
    <Stack gap={4}>
      {[undefined, carbon].map((href) => {
        const row = (
          <Stack direction="row" gap={4}>
            <Icon {...args} name="status-info" size="sm" />
            <Icon {...args} name="status-info" size="md" />
            <Icon {...args} name="status-info" size="lg" />
            <span>
              Inherit <Icon {...args} name="status-info" />
            </span>
          </Stack>
        );
        return href ? (
          <IconSprite key="carbon" href={href}>
            {row}
          </IconSprite>
        ) : (
          <div key="lucide">{row}</div>
        );
      })}
    </Stack>
  ),
};

/** Today's placeholder next to the contract's close icon in the same button. */
export const InButtons: Story = {
  name: 'In buttons',
  render: () => (
    <Stack direction="row" gap={3}>
      <Button variant="tertiary" iconStart={<CloseIcon />} aria-label="Close (placeholder)" />
      <Button variant="tertiary" iconStart={<Icon name="close" />} aria-label="Close" />
      <Button size="sm" variant="secondary" iconEnd={<Icon name="chevron-down" />}>
        Sort by
      </Button>
      <Button size="lg" iconStart={<Icon name="check" />}>
        Approve
      </Button>
    </Stack>
  ),
};

/** A label makes an icon an image with a name; without one it's hidden. */
export const Meaningful: Story = {
  render: () => (
    <Stack direction="row" gap={2}>
      <Icon name="status-warning" size="md" label="Warning" />
      <span>Your session ends in 5 minutes</span>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Warning' })).toBeVisible();
  },
};

export const Decorative: Story = {
  render: () => (
    <Button variant="secondary" iconEnd={<Icon name="external-link" />}>
      Open guidance
    </Button>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Open guidance' })).toBeVisible();
    await expect(canvas.queryAllByRole('img')).toHaveLength(0);
  },
};
