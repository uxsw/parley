import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Footer } from '../../recipes/Footer/Footer';
import { Header } from '../../recipes/Header/Header';
import { Stack } from '../Stack/Stack';
import { Container } from './Container';

const Box = ({ label }: { label: string }) => <div className="sb-box">{label}</div>;

/** Where an element's content starts and ends, inside its padding. */
const edgesOf = (element: Element) => {
  const { left, right } = element.getBoundingClientRect();
  const { paddingLeft, paddingRight } = getComputedStyle(element);
  return [left + parseFloat(paddingLeft), right - parseFloat(paddingRight)].map(Math.round);
};

const meta = {
  title: 'Layout/Container',
  component: Container,
  parameters: { bleed: true },
  render: (args) => (
    <Container {...args}>
      <Box label="The page’s content" />
    </Container>
  ),
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHeaderAndFooter: Story = {
  name: 'With Header and Footer',
  render: () => (
    <>
      <Header
        logo="Acme"
        homeLabel="Acme, home"
        skipTo="#main"
        links={[{ label: 'Projects', href: '#projects' }]}
      />
      <Container as="main" id="main" data-testid="content">
        <Box label="Lines up with the logo above and the words below" />
      </Container>
      <Footer links={[{ label: 'Projects', href: '#projects' }]}>Made by Acme Ltd</Footer>
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    const edges = edgesOf(canvas.getByTestId('content'));
    for (const part of ['.pl-header__inner', '.pl-footer__inner']) {
      await expect(edgesOf(canvasElement.querySelector(part)!)).toEqual(edges);
    }
  },
};

export const Edges: Story = {
  name: 'Space at the edges',
  render: () => (
    <Stack gap={6}>
      {['20rem', '24rem', '60rem', '90rem', '120rem'].map((width) => (
        <div key={width} style={{ inlineSize: width }}>
          <Container data-testid={width}>
            <Box label={`In a space ${width} wide`} />
          </Container>
        </div>
      ))}
    </Stack>
  ),
  // 16px on a phone, up to 48px, then centred once the page is as wide as it gets.
  play: async ({ canvas }) => {
    for (const [width, space] of [
      ['20rem', 16],
      ['24rem', 16],
      ['60rem', 33],
      ['90rem', 48],
      ['120rem', 288],
    ] as const) {
      const { paddingLeft, paddingRight } = getComputedStyle(canvas.getByTestId(width));
      await expect(Math.round(parseFloat(paddingLeft))).toBe(space);
      await expect(paddingRight).toBe(paddingLeft);
    }
  },
};

export const NarrowerPage: Story = {
  name: 'A narrower page',
  render: () => (
    <div style={{ '--pl-size-page': '40rem' } as React.CSSProperties}>
      <Container>
        <Box label="At most 40rem wide, with the space at its edges" />
      </Container>
    </div>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <Container key={surface} as="section" data-surface={surface}>
          <p>The {surface} surface reaches both edges, and the words stay in line.</p>
        </Container>
      ))}
    </>
  ),
};
