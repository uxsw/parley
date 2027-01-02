import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import claims from '../../stories/pictures/claims.svg';
import late from '../../stories/pictures/late.svg';
import seats from '../../stories/pictures/seats.svg';
import { Stack } from '../Stack/Stack';
import { Stat, StatGroup } from './Stat';

const meta = {
  title: 'Components/Stat',
  component: Stat,
  subcomponents: { StatGroup },
  args: { figure: '214', label: 'claims this month' },
  argTypes: {
    figure: { control: 'text' },
    label: { control: 'text' },
    picture: { control: false },
  },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each picture is made of the number beside it. See the Illustration guide. */
export const Default: Story = {
  render: (args) => (
    <StatGroup aria-label="Claims at a glance">
      <Stat {...args} picture={args.picture ?? <img src={claims} alt="" />} />
      <Stat figure="34" label="of 40 seats used" picture={<img src={seats} alt="" />} />
      <Stat figure="3" label="of 12 open claims are late" picture={<img src={late} alt="" />} />
    </StatGroup>
  ),
};

export const WithoutPictures: Story = {
  name: 'Without pictures',
  render: () => (
    <StatGroup aria-label="Claims at a glance">
      <Stat figure="214" label="claims this month" />
      <Stat figure="34" label="of 40 seats used" />
      <Stat figure="3" label="of 12 open claims are late" />
      <Stat figure="£8,420" label="waiting to be paid" />
    </StatGroup>
  ),
};

export const Linked: Story = {
  name: 'As links',
  render: () => (
    <StatGroup aria-label="Claims at a glance">
      <Stat
        figure="214"
        label="claims this month"
        href="#claims"
        picture={<img src={claims} alt="" />}
      />
      <Stat
        figure="34"
        label="of 40 seats used"
        href="#seats"
        picture={<img src={seats} alt="" />}
      />
      <Stat
        figure="3"
        label="of 12 open claims are late"
        href="#late"
        picture={<img src={late} alt="" />}
      />
    </StatGroup>
  ),
  // The figure and its label are read together, and pressing the picture follows the link too.
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: '214 claims this month' });
    await expect(link).toHaveAttribute('href', '#claims');
    await expect(link).toContainElement(link.querySelector('img'));
    await expect(canvas.getByRole('list', { name: 'Claims at a glance' })).toBeVisible();
  },
};

export const NarrowSpace: Story = {
  name: 'In a narrow space',
  render: () => (
    <Stack gap={8} style={{ maxWidth: '21rem' }}>
      <StatGroup aria-label="With pictures">
        <Stat
          figure="214"
          label="claims this month"
          href="#claims"
          picture={<img src={claims} alt="" />}
        />
        <Stat
          figure="34"
          label="of 40 seats used"
          href="#seats"
          picture={<img src={seats} alt="" />}
        />
        <Stat
          figure="3"
          label="of 12 open claims are late"
          href="#late"
          picture={<img src={late} alt="" />}
        />
      </StatGroup>
      <StatGroup aria-label="Without pictures">
        <Stat figure="214" label="claims this month" />
        <Stat figure="34" label="of 40 seats used" />
        <Stat figure="3" label="of 12 open claims are late" />
      </StatGroup>
    </Stack>
  ),
};

/** Use the content scale on pages people read, such as a home page. */
export const OnAPageToRead: Story = {
  name: 'On a page to read',
  render: () => (
    <div data-type-scale="content">
      <StatGroup aria-label="Claims at a glance">
        <Stat
          figure="214"
          label="claims this month"
          href="#claims"
          picture={<img src={claims} alt="" />}
        />
        <Stat
          figure="34"
          label="of 40 seats used"
          href="#seats"
          picture={<img src={seats} alt="" />}
        />
        <Stat
          figure="3"
          label="of 12 open claims are late"
          href="#late"
          picture={<img src={late} alt="" />}
        />
      </StatGroup>
    </div>
  ),
};

export const LongContent: Story = {
  name: 'With long words and figures',
  render: () => (
    <StatGroup aria-label="This year">
      <Stat figure="£1,284,906,312.50" label="paid to people in every region we work in" />
      <Stat figure="None" label="waiting for approval" />
      <Stat figure="98.6%" label="Krankenversicherungsbeitragsrückerstattungen paid on time" />
    </StatGroup>
  ),
  // A word too long for its column breaks, instead of running into the next one.
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list');
    for (const width of ['32rem', '18rem']) {
      list.parentElement!.style.width = width;
      for (const item of canvas.getAllByRole('listitem'))
        await expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth);
    }
    list.parentElement!.style.width = '';
  },
};

/** Every count, at every width: always one row, or one list. Nothing is left over on a second row. */
export const NeverASecondRow: Story = {
  name: 'Never a second row',
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Stack gap={8} data-testid="space">
      {[2, 3, 4, 5, 6, 7].map((count) => (
        <StatGroup key={count} aria-label={`${count} figures`}>
          {Array.from({ length: count }, (_, i) => (
            <Stat key={i} figure={i + 1} label="of them" />
          ))}
        </StatGroup>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    const space = canvas.getByTestId('space');
    // The width, in rem, where each count becomes a row. Seven is too many, so it's always a list.
    const rowFrom = [32, 32, 44, 54, 64, Infinity];
    for (const width of [20, 32, 40, 44, 50, 54, 60, 64, 90]) {
      space.style.width = `${width}rem`;
      canvas.getAllByRole('list').forEach((list, i) => {
        const tops = [...list.children].map((item) => Math.round(item.getBoundingClientRect().top));
        const rows = new Set(tops).size;
        expect(rows, `${i + 2} figures at ${width}rem`).toBe(width >= rowFrom[i] ? 1 : i + 2);
      });
    }
    space.style.width = '';
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Stack gap={8}>
            <StatGroup aria-label={`With pictures, on ${surface}`}>
              <Stat
                figure="214"
                label="claims this month"
                href={`#${surface}-claims`}
                picture={<img src={claims} alt="" />}
              />
              <Stat figure="34" label="of 40 seats used" picture={<img src={seats} alt="" />} />
              <Stat
                figure="3"
                label="of 12 open claims are late"
                picture={<img src={late} alt="" />}
              />
            </StatGroup>
            <StatGroup aria-label={`Without pictures, on ${surface}`}>
              <Stat figure="214" label="claims this month" href={`#${surface}-list`} />
              <Stat figure="34" label="of 40 seats used" />
            </StatGroup>
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};
