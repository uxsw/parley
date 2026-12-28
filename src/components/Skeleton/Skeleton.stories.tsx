import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Grid } from '../Grid/Grid';
import { Stack } from '../Stack/Stack';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { lines: 3 },
  argTypes: { lines: { control: { type: 'number', min: 1, max: 8 } } },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OneLine: Story = {
  name: 'One line',
  args: { lines: 1 },
};

/** Show what you already know, such as the title, and say what is happening in words. */
export const InACard: Story = {
  name: 'In a card',
  render: () => (
    <Grid>
      <Card title="Recent activity" aria-busy="true">
        <Skeleton lines={2} />
        <p role="status">Loading recent activity…</p>
      </Card>
      <Card title="Comments">
        <p>Priya asked for a shorter introduction, and Tom approved the new prices.</p>
      </Card>
    </Grid>
  ),
};

/** Load it again to see the text take the skeleton's place. */
export const Arriving: Story = {
  name: 'Text arriving',
  render: function Render() {
    const [loading, setLoading] = useState(false);
    const load = () => {
      setLoading(true);
      setTimeout(() => setLoading(false), 3000);
    };
    return (
      <Stack gap={4}>
        <Card title="Recent activity" aria-busy={loading}>
          {loading ? <Skeleton lines={1} /> : <p>Priya published the pricing page.</p>}
        </Card>
        <Stack direction="row">
          <Button
            variant="secondary"
            onClick={load}
            loading={loading}
            loadingLabel="Loading activity"
          >
            Load again
          </Button>
        </Stack>
      </Stack>
    );
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Grid>
            <Skeleton />
            <Card title={`In a card on ${surface}`}>
              <Skeleton />
            </Card>
          </Grid>
        </div>
      ))}
    </Stack>
  ),
};

const hidden = ['!dev', '!autodocs'];

/** The card stays the same size, so nothing moves when the text arrives. */
export const TestArriving: Story = {
  ...Arriving,
  tags: hidden,
  play: async ({ canvas, canvasElement }) => {
    const card = canvasElement.querySelector('.pl-card')!;
    const before = card.getBoundingClientRect();
    await userEvent.click(canvas.getByRole('button', { name: 'Load again' }));
    const skeleton = await waitFor(() => {
      const found = canvasElement.querySelector('.pl-skeleton');
      expect(found).not.toBeNull();
      return found!;
    });
    await expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    const after = card.getBoundingClientRect();
    await expect(after.height).toBeCloseTo(before.height, 0);
    await expect(after.width).toBeCloseTo(before.width, 0);
  },
};

/** As tall as the text it stands in for, on both type scales. */
export const TestSize: Story = {
  tags: hidden,
  render: () => (
    <Stack gap={6}>
      {(['ui', 'content'] as const).map((scale) => (
        <div key={scale} data-type-scale={scale}>
          <Skeleton lines={3} />
          <p>
            One
            <br />
            Two
            <br />
            Three
          </p>
        </div>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const heights = (selector: string) =>
      [...canvasElement.querySelectorAll(selector)].map((e) => e.getBoundingClientRect().height);
    const skeletons = heights('.pl-skeleton');
    const paragraphs = heights('p');
    await expect(skeletons[0]).toBeCloseTo(paragraphs[0], 0);
    await expect(skeletons[1]).toBeCloseTo(paragraphs[1], 0);
    await expect(skeletons[1]).toBeGreaterThan(skeletons[0]);
  },
};

/** A taller neighbour in a Grid doesn't pull the lines apart. */
export const TestBesideSomethingTall: Story = {
  tags: hidden,
  render: () => (
    <Grid min="sm">
      <Skeleton lines={3} />
      <p>
        One
        <br />
        Two
        <br />
        Three
        <br />
        Four
        <br />
        Five
        <br />
        Six
      </p>
    </Grid>
  ),
  play: async ({ canvasElement }) => {
    const tops = [...canvasElement.querySelectorAll('.pl-skeleton__line')].map(
      (line) => line.getBoundingClientRect().top,
    );
    const lineHeight = parseFloat(getComputedStyle(canvasElement.querySelector('p')!).lineHeight);
    await expect(tops[1] - tops[0]).toBeCloseTo(lineHeight, 0);
  },
};

/** It fills the width in every Stack, including those that don't stretch what's in them. */
export const TestInEveryStack: Story = {
  tags: hidden,
  render: () => (
    <Stack>
      <Stack>
        <Skeleton />
      </Stack>
      {(['start', 'center', 'end'] as const).map((align) => (
        <Stack key={align} align={align}>
          <Skeleton />
        </Stack>
      ))}
      <Stack direction="row">
        <Skeleton />
      </Stack>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const skeletons = [...canvasElement.querySelectorAll('.pl-skeleton')];
    await expect(skeletons).toHaveLength(5);
    for (const skeleton of skeletons) {
      const { width } = skeleton.getBoundingClientRect();
      await expect(width).toBeGreaterThan(0);
      await expect(width).toBeCloseTo(skeleton.parentElement!.getBoundingClientRect().width, 0);
    }
  },
};

/** The light starts at the right on a right-to-left page, and never makes the page scroll sideways. */
export const TestRightToLeft: Story = {
  tags: hidden,
  render: () => (
    <div dir="rtl">
      <Skeleton />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const skeleton = canvasElement.querySelector('.pl-skeleton')!;
    const start = getComputedStyle(skeleton).getPropertyValue('--_skeleton-start').trim();
    await expect(start).toBe('100%');
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
  },
};
