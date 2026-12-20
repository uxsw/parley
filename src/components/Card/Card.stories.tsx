import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import calendar from '../../stories/pictures/calendar.svg';
import chart from '../../stories/pictures/chart.svg';
import people from '../../stories/pictures/people.svg';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { Card } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'Monthly revenue',
    children: <p>Income by product and region, updated every morning.</p>,
  },
  argTypes: {
    as: { control: 'inline-radio', options: ['article', 'li', 'section', 'div'] },
    surface: { control: 'select', options: [undefined, 'default', 'subtle', 'inverse', 'brand'] },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
    children: { control: false },
    media: { control: false },
    footer: { control: false },
  },
} satisfies Meta<typeof Card>;

const narrow = [
  (Story: () => React.ReactNode) => (
    <div style={{ maxWidth: '20rem' }}>
      <Story />
    </div>
  ),
];

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { decorators: narrow };

export const WithMedia: Story = {
  name: 'With a picture',
  decorators: narrow,
  args: { media: <img src={chart} alt="" /> },
};

export const WithFooter: Story = {
  name: 'With actions',
  decorators: narrow,
  args: {
    footer: (
      <Stack direction="row" gap={3}>
        <Button size="sm" variant="secondary">
          Share
        </Button>
        <Button size="sm" variant="tertiary">
          Duplicate
        </Button>
      </Stack>
    ),
  },
};

export const Linked: Story = {
  name: 'Whole card as a link',
  decorators: narrow,
  args: { href: '#revenue', media: <img src={chart} alt="" /> },
  // A linked card is one link, named by its title and not by everything in it.
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(1);
    await expect(canvas.getByRole('link', { name: 'Monthly revenue' })).toHaveAttribute(
      'href',
      '#revenue',
    );
  },
};

const onSave = fn();

export const LinkedWithAction: Story = {
  name: 'Linked, with its own action',
  decorators: narrow,
  args: {
    href: '#revenue',
    footer: (
      <>
        <span>Updated today</span>
        <Button size="sm" variant="secondary" aria-label="Save Monthly revenue" onClick={onSave}>
          Save
        </Button>
      </>
    ),
  },
  // The button does its own job, and the rest of the card, its text included, is the link.
  play: async ({ canvas, userEvent }) => {
    onSave.mockClear();
    const link = canvas.getByRole('link', { name: 'Monthly revenue' });
    const onFollow = fn((event: Event) => event.preventDefault());
    link.addEventListener('click', onFollow);

    await userEvent.click(canvas.getByRole('button', { name: 'Save Monthly revenue' }));
    await expect(onSave).toHaveBeenCalledOnce();
    await expect(onFollow).not.toHaveBeenCalled();

    const text = canvas.getByText(/Income by product/).getBoundingClientRect();
    await expect(document.elementFromPoint(text.x + 5, text.y + 5)).toBe(link);
    link.removeEventListener('click', onFollow);
  },
};

const reports = [
  {
    title: 'Monthly revenue',
    text: 'Income by product and region, updated every morning.',
    picture: chart,
    updated: 'Updated today',
  },
  {
    title: 'Team activity',
    text: 'Who has been working on what, and where they might need a hand. Covers the last 30 days.',
    picture: people,
    updated: 'Updated 2 hours ago',
  },
  {
    title: 'Upcoming renewals',
    text: 'Contracts that end this quarter.',
    picture: calendar,
    updated: 'Updated yesterday',
  },
];

export const Grid: Story = {
  name: 'Grid of linked cards',
  render: () => (
    <ul className="sb-card-grid">
      {reports.map(({ title, text, picture, updated }) => (
        <Card
          key={title}
          as="li"
          title={title}
          href={`#${title}`}
          media={<img src={picture} alt="" />}
          footer={<span>{updated}</span>}
        >
          <p>{text}</p>
        </Card>
      ))}
    </ul>
  ),
};

export const GridWithoutMedia: Story = {
  name: 'Grid without pictures',
  render: () => (
    <ul className="sb-card-grid">
      {reports.map(({ title, text }) => (
        <Card key={title} as="li" title={title} href={`#${title}`}>
          <p>{text}</p>
        </Card>
      ))}
    </ul>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <ul className="sb-card-grid">
            <Card as="li" title="Plain card">
              <p>Sits on the {surface} surface.</p>
            </Card>
            <Card
              as="li"
              title="Linked card"
              href={`#${surface}`}
              footer={
                <Button
                  size="sm"
                  variant="secondary"
                  aria-label={`Save the card on the ${surface} surface`}
                >
                  Save
                </Button>
              }
            >
              <p>Has an arrow, and its own action.</p>
            </Card>
          </ul>
        </div>
      ))}
    </Stack>
  ),
};

export const WithItsOwnSurface: Story = {
  name: 'With its own surface',
  render: () => (
    <ul className="sb-card-grid">
      <Card as="li" title="Plain card" href="#plain">
        <p>Most cards in a set look like this.</p>
      </Card>
      <Card as="li" surface="inverse" title="Inverse card" href="#inverse">
        <p>One card that should stand out. Everything inside adapts.</p>
      </Card>
      <Card as="li" surface="brand" title="Brand card" href="#brand">
        <p>The one to notice first.</p>
      </Card>
    </ul>
  ),
};
