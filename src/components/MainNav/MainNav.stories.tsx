import type { Meta, StoryObj } from '@storybook/react-vite';
import type { HTMLAttributes } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { MainNav } from './MainNav';

// Header's own frame, which MainNav takes its width and place from. In a real page, use Header.
const Frame = ({
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { 'data-surface'?: string }) => (
  <div className="pl-header" {...rest}>
    <div className="pl-header__inner">{children}</div>
  </div>
);

const meta = {
  title: 'Components/MainNav',
  component: MainNav,
  parameters: { bleed: true },
  args: {
    collapseBelow: 'sm',
    links: [
      { label: 'Projects', href: '#projects', current: 'page' },
      { label: 'Usage', href: '#usage' },
      { label: 'Team', href: '#team' },
    ],
    endLinks: [
      { label: 'Documentation', href: 'https://example.com/docs' },
      { label: 'Support', href: 'https://example.com/support' },
    ],
  },
  argTypes: {
    art: { control: false },
    collapseBelow: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    width: { control: 'inline-radio', options: ['page', 'full'] },
  },
  render: (args) => (
    <Frame>
      <MainNav {...args} />
    </Frame>
  ),
} satisfies Meta<typeof MainNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Row: Story = { name: 'A row, with room' };

export const Collapsed: Story = {
  name: 'A menu, without room',
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '24rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const WithArt: Story = {
  ...Collapsed,
  name: 'With a drawing',
  args: {
    art: (
      <svg viewBox="0 0 100 100">
        <path d="M0 100V50a50 50 0 0 1 100 0v50z" fill="currentColor" />
      </svg>
    ),
  },
};

export const Opens: Story = {
  ...WithArt,
  name: 'Opens and closes',
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByRole('button', { name: 'Menu' });
    await expect(canvas.queryByRole('link', { name: 'Usage' })).toBeNull();
    await userEvent.click(menu);
    await waitFor(() => expect(canvas.getByRole('link', { name: 'Support' })).toBeVisible());
    await userEvent.click(menu);
    await waitFor(() => expect(canvas.queryByRole('link', { name: 'Usage' })).toBeNull());
    // Left open, so its links and colours are checked too.
    await userEvent.click(menu);
    await waitFor(() => expect(canvas.getByRole('link', { name: 'Usage' })).toBeVisible());
  },
};

export const LongLabels: Story = {
  ...Collapsed,
  name: 'More and longer links',
  args: {
    links: [
      'Overview',
      'Projects',
      'Deployments and environments',
      'Usage',
      'Integrations',
      'Team',
      'Billing',
    ].map((label) => ({ label, href: `#${label.toLowerCase().replaceAll(' ', '-')}` })),
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: (args) => (
    <>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <Frame key={s} data-surface={s}>
          <MainNav {...args} label={`Main, on ${s}`} />
        </Frame>
      ))}
    </>
  ),
};
