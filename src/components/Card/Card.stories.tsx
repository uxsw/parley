import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Card } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'Renew a licence',
    children: <p>Renew online in about 10 minutes. You’ll need your current licence number.</p>,
  },
  argTypes: {
    surface: { control: 'select', options: [undefined, 'default', 'subtle', 'inverse', 'brand'] },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
    children: { control: false },
    footer: { control: false },
  },
} satisfies Meta<typeof Card>;

const narrow = [
  (Story: () => React.ReactNode) => (
    <div style={{ maxWidth: '24rem' }}>
      <Story />
    </div>
  ),
];

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { decorators: narrow };

export const WithFooter: Story = {
  name: 'With actions',
  decorators: narrow,
  args: {
    footer: (
      <Stack direction="row" gap={3}>
        <Button size="sm">Renew</Button>
        <Button size="sm" variant="tertiary">
          Check eligibility
        </Button>
      </Stack>
    ),
  },
};

export const Linked: Story = {
  name: 'Whole card as a link',
  // A linked card is one link, named by its title.
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(1);
    await expect(canvas.getByRole('link', { name: 'Renew a licence' })).toHaveAttribute(
      'href',
      '#renew',
    );
  },
  decorators: narrow,
  args: { href: '#renew' },
};

export const Grid: Story = {
  name: 'Grid of linked cards',
  render: () => (
    <ul className="sb-card-grid">
      {['Renew a licence', 'Report a change', 'Pay a fee', 'Get help'].map((t) => (
        <Card key={t} as="li" title={t} href={`#${t}`}>
          <p>Short description of what you can do here.</p>
        </Card>
      ))}
    </ul>
  ),
};

export const OnASurface: Story = {
  name: 'White cards on a subtle page',
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="sb-surface">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Stack direction="row" gap={4}>
      <Card surface="default" title="Default card">
        <p>surface="default" gives a white card.</p>
      </Card>
      <Card surface="inverse" title="Inverse card" href="#inverse">
        <p>Everything inside adapts.</p>
      </Card>
    </Stack>
  ),
};
