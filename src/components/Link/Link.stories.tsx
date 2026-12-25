import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Stack } from '../Stack/Stack';
import { Link } from './Link';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: { href: '#guidance', children: 'Read the guidance', variant: 'default', external: false },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'subtle', 'nav'] } },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InText: Story = {
  name: 'In a sentence',
  render: () => (
    <p>
      You can <Link href="#change">change your answers</Link> before you submit.
    </p>
  ),
};

export const Subtle: Story = { args: { variant: 'subtle', children: 'Privacy policy' } };

export const External: Story = {
  args: { href: 'https://www.w3.org/WAI/', external: true, children: 'Web accessibility guidance' },
};

export const ExternalInText: Story = {
  name: 'New tab, in a sentence',
  render: () => (
    <p>
      Read the{' '}
      <Link href="https://www.w3.org/WAI/" external>
        web accessibility guidance
      </Link>{' '}
      before you start.
    </p>
  ),
};

export const CurrentPage: Story = {
  name: 'Current page',
  render: () => (
    <nav aria-label="Account">
      <Stack gap={3}>
        <Link href="#profile">Profile</Link>
        <Link href="#billing" aria-current="page">
          Billing
        </Link>
        <Link href="#team">Team</Link>
      </Stack>
    </nav>
  ),
};

export const Navigation: Story = {
  render: () => (
    <nav aria-label="Main">
      <Stack direction="row" gap={6}>
        <Link href="#projects" variant="nav" aria-current="page">
          Projects
        </Link>
        <Link href="#usage" variant="nav">
          Usage
        </Link>
        <Link href="#team" variant="nav">
          Team
        </Link>
      </Stack>
    </nav>
  ),
};

export const Download: Story = {
  args: { href: '/media-kit.pdf', download: true, children: 'Media kit (PDF, 2.4MB)' },
};

export const EmailAndPhone: Story = {
  name: 'Email and phone',
  render: () => (
    <p>
      Email <Link href="mailto:help@example.com">help@example.com</Link> or call{' '}
      <Link href="tel:+442079460000">020 7946 0000</Link>.
    </p>
  ),
};

export const WithRel: Story = {
  name: 'With a rel of its own',
  args: {
    href: 'https://example.com/review',
    external: true,
    rel: 'nofollow ugc',
    children: 'Sam’s review',
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', {
      name: 'Sam’s review (opens in new tab)',
    });
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer nofollow ugc');
    await expect(link).toHaveAttribute('target', '_blank');
  },
};

export const LongAddress: Story = {
  name: 'Long web address',
  args: {
    href: 'https://example.com/reports',
    children: 'https://example.com/reports/2026/quarterly-revenue-by-product-and-region',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '20rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="pl-stack pl-stack--gap-4">
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <p>
            A <Link href="#a">default link</Link>, a{' '}
            <Link href="#b" variant="subtle">
              subtle link
            </Link>{' '}
            and an{' '}
            <Link href="https://example.com" external>
              external link
            </Link>
            .
          </p>
          <nav aria-label={`Example on ${s}`}>
            <Link href="#c" variant="nav" aria-current="page">
              Current navigation link
            </Link>
          </nav>
        </div>
      ))}
    </div>
  ),
};
