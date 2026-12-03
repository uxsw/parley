import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: { href: '#guidance', children: 'Read the guidance', variant: 'default', external: false },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'subtle'] } },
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

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="pl-stack pl-stack--gap-4">
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <p key={s} data-surface={s} className="sb-surface">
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
      ))}
    </div>
  ),
};
