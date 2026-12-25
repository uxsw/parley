import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../../components/Link/Link';
import { Footer } from './Footer';

const meta = {
  title: 'Recipes/Footer',
  component: Footer,
  parameters: { bleed: true },
  args: {
    children: '© 2026 Acme Ltd',
    links: [
      { label: 'Status', href: '#status' },
      { label: 'Privacy', href: '#privacy' },
      { label: 'Accessibility', href: '#accessibility' },
    ],
  },
  argTypes: {
    children: { control: 'text' },
    width: { control: 'inline-radio', options: ['page', 'full'] },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSentences: Story = {
  name: 'With a sentence or two',
  args: {
    children: (
      <p>
        Made by Acme. Free to use, copy and change, under the{' '}
        <Link href="#licence">MIT licence</Link>.
      </p>
    ),
  },
};

export const LinksOnly: Story = { name: 'Links only', args: { children: undefined } };

export const Narrow: Story = {
  name: 'In a narrow space',
  args: WithSentences.args,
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
  render: (args) => (
    <>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        // Only one footer on a page can be the page's own, so these sit in sections.
        <section key={s} aria-label={s}>
          <Footer {...args} data-surface={s} navLabel={`Footer, on ${s}`} />
        </section>
      ))}
    </>
  ),
};
