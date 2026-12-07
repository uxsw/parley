import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import contract from '../../../icons/contract.json';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Icon, type IconName } from './Icon';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  args: { name: 'status-info', size: 'md' },
  argTypes: {
    name: { control: 'select', options: Object.keys(contract.roles) },
    size: { control: 'inline-radio', options: ['inherit', 'sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every role in the icon contract, what it means and which components use it. */
export const Contract: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-table">
      <thead>
        <tr>
          <th>Icon</th>
          <th>Role</th>
          <th>Meaning</th>
          <th>Used by</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(contract.roles).map(([role, { description, usedBy }]) => (
          <tr key={role}>
            <td>
              <Icon name={role as IconName} size="md" />
            </td>
            <td>
              <code>{role}</code>
            </td>
            <td>{description}</td>
            <td>{usedBy.join(', ')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

/** sm, md and lg are fixed; inherit follows the text around it. sm uses Carbon's 16px drawing. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack direction="row" gap={4}>
      <Icon name="status-warning" size="sm" />
      <Icon name="status-warning" size="md" />
      <Icon name="status-warning" size="lg" />
      <span>
        Inherit <Icon name="status-warning" />
      </span>
    </Stack>
  ),
};

/** Buttons size the icons they're given to the label's text. */
export const InButtons: Story = {
  name: 'In buttons',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack direction="row" gap={3}>
      <Button size="sm" variant="secondary" iconEnd={<Icon name="chevron-down" />}>
        Sort by
      </Button>
      <Button iconStart={<Icon name="check" />}>Approve</Button>
      <Button size="lg" variant="secondary" iconEnd={<Icon name="external-link" />}>
        Open guidance
      </Button>
      <Button variant="tertiary" iconStart={<Icon name="close" />} aria-label="Close" />
    </Stack>
  ),
};

/** A label makes an icon an image with a name, for an icon that means something on its own. */
export const Meaningful: Story = {
  parameters: { controls: { disable: true } },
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

/** Without a label an icon is hidden, and the text beside it carries the meaning. */
export const Decorative: Story = {
  parameters: { controls: { disable: true } },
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

/** Icons take the text colour, so they work on every surface. */
export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Stack direction="row" gap={4}>
            {(Object.keys(contract.roles) as IconName[]).map((role) => (
              <Icon key={role} name={role} size="md" />
            ))}
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
