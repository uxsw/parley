import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Card } from '../Card/Card';
import { Stack } from '../Stack/Stack';
import { Grid } from './Grid';

const Box = ({ label }: { label: string }) => <div className="sb-box">{label}</div>;

/** How many columns a grid has now. Columns with nothing in them have no width. */
const columnsOf = (grid: Element) =>
  getComputedStyle(grid)
    .gridTemplateColumns.split(' ')
    .filter((width) => parseFloat(width) > 0).length;

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  args: { min: 'md', gap: 'md' },
  argTypes: {
    min: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    gap: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  render: (args) => (
    <Grid {...args}>
      {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
        <Box key={label} label={label} />
      ))}
    </Grid>
  ),
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { name: 'Small columns', args: { min: 'sm' } };
export const Large: Story = { name: 'Large columns', args: { min: 'lg' } };

export const Gaps: Story = {
  name: 'Every gap',
  render: () => (
    <Stack gap={8}>
      {(['sm', 'md', 'lg'] as const).map((gap) => (
        <Stack key={gap} gap={2}>
          <p>gap=&quot;{gap}&quot;</p>
          <Grid gap={gap} data-testid={gap}>
            {['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((label) => (
              <Box key={label} label={label} />
            ))}
          </Grid>
        </Stack>
      ))}
    </Stack>
  ),
  // Each size is its own, and the same across and down.
  play: async ({ canvas }) => {
    const gaps = ['sm', 'md', 'lg'].map((id) => getComputedStyle(canvas.getByTestId(id)));
    await expect(gaps.map((style) => style.columnGap)).toEqual(['16px', '24px', '32px']);
    await expect(gaps.map((style) => style.rowGap)).toEqual(['16px', '24px', '32px']);
  },
};

export const Cards: Story = {
  name: 'List of cards',
  render: () => (
    <Grid as="ul">
      <Card as="li" title="Monthly revenue" href="#revenue">
        <p>Income by product and region, updated every morning.</p>
      </Card>
      <Card as="li" title="Team activity" href="#activity">
        <p>Who has been working on what, and where they might need a hand.</p>
      </Card>
      <Card as="li" title="Upcoming renewals" href="#renewals">
        <p>Contracts that end this quarter.</p>
      </Card>
    </Grid>
  ),
  // Without bullets, Safari only announces a list that says it is one.
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('list')).toHaveAttribute('role', 'list');
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
  },
};

export const FitsItsSpace: Story = {
  name: 'Fits the space it’s in',
  render: () => (
    <Stack gap={8}>
      {['10rem', '20rem', '34rem', '52rem'].map((width) => (
        <Stack key={width} gap={2} style={{ inlineSize: width }}>
          <p>In a space {width} wide</p>
          <Grid data-testid={width}>
            <Box label="One" />
            <Box label="Two" />
            <Box label="Three" />
          </Grid>
        </Stack>
      ))}
    </Stack>
  ),
  // It goes by its own space, not the screen's, and never spills out of a narrow one.
  play: async ({ canvas }) => {
    for (const [width, columns] of [
      ['10rem', 1],
      ['20rem', 1],
      ['34rem', 2],
      ['52rem', 3],
    ] as const) {
      const grid = canvas.getByTestId(width);
      await expect(columnsOf(grid)).toBe(columns);
      await expect(grid.scrollWidth).toBeLessThanOrEqual(grid.clientWidth);
    }
  },
};

export const FewItems: Story = {
  name: 'Fewer items than fill a row',
  render: () => (
    <Grid min="sm">
      <Box label="One" />
      <Box label="Two" />
    </Grid>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Grid as="ul">
            <Card as="li" title="First card">
              <p>Sits on the {surface} surface.</p>
            </Card>
            <Card as="li" title="Second card">
              <p>The same width and height as the first.</p>
            </Card>
          </Grid>
        </div>
      ))}
    </Stack>
  ),
};
