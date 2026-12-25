import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserAvatar } from '@carbon/icons-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../../components/Button/Button';
import { Icon } from '../../components/Icon/Icon';
import { Menu } from '../../components/Menu/Menu';
import { Header } from './Header';

const meta = {
  title: 'Recipes/Header',
  component: Header,
  parameters: { bleed: true },
  args: {
    logo: 'Acme',
    homeLabel: 'Acme, home',
    homeHref: '#home',
    skipTo: '#main',
    collapseBelow: 'sm',
    links: [
      { label: 'Projects', href: '#projects', current: 'page' },
      { label: 'Usage', href: '#usage' },
      { label: 'Team', href: '#team' },
    ],
  },
  argTypes: {
    logo: { control: 'text' },
    actions: { control: false },
    collapseBelow: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    width: { control: 'inline-radio', options: ['page', 'full'] },
  },
  // The page under the header, so "Skip to content" has somewhere to go.
  decorators: [
    (Story) => (
      <>
        <Story />
        <main id="main" className="sb-canvas">
          <h1>Projects</h1>
        </main>
      </>
    ),
  ],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoGroups: Story = {
  name: 'Two groups of links',
  args: {
    endLinks: [
      { label: 'Documentation', href: 'https://example.com/docs' },
      { label: 'Support', href: 'https://example.com/support' },
    ],
  },
};

const account = (
  <Menu
    align="end"
    trigger={
      <Button variant="tertiary" iconStart={<UserAvatar />} iconEnd={<Icon name="chevron-down" />}>
        Jo Bloggs
      </Button>
    }
    items={[{ label: 'Your profile', href: '#profile' }, { label: 'Sign out' }]}
  />
);

export const WithActions: Story = {
  name: 'With an account menu',
  args: { actions: account, width: 'full' },
};

export const Narrow: Story = {
  name: 'In a narrow space',
  args: { endLinks: [{ label: 'Support', href: 'https://example.com/support' }] },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '24rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const NarrowOpens: Story = {
  ...Narrow,
  name: 'Opens and closes its menu',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByRole('button', { name: 'Menu' });
    await expect(canvas.queryByRole('link', { name: 'Usage' })).toBeNull();
    await userEvent.click(menu);
    const link = await canvas.findByRole('link', { name: 'Usage' });
    await waitFor(() => expect(link).toBeVisible());
    // Following a link closes it too: tests/keyboard checks that, as it would move this page on.
    await userEvent.click(menu);
    await waitFor(() => expect(canvas.queryByRole('link', { name: 'Usage' })).toBeNull());
  },
};

export const ManyLinks: Story = {
  name: 'More links than fit',
  args: {
    links: ['Overview', 'Projects', 'Deployments', 'Usage', 'Integrations', 'Team', 'Billing'].map(
      (label) => ({ label, href: `#${label.toLowerCase()}` }),
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '42rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: (args) => (
    <>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        // Only one header on a page can be its banner, so these sit in sections.
        <section key={s} aria-label={s}>
          <Header {...args} data-surface={s} navLabel={`Main, on ${s}`} />
        </section>
      ))}
    </>
  ),
};
