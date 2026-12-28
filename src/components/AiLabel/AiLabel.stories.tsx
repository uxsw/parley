import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Card } from '../Card/Card';
import { Grid } from '../Grid/Grid';
import { Link } from '../Link/Link';
import { Stack } from '../Stack/Stack';
import { AiLabel } from './AiLabel';

const explanation = (
  <p>AI wrote this from the last 30 days of support messages. No one has checked it.</p>
);

const meta = {
  title: 'Components/AiLabel',
  component: AiLabel,
  args: { children: explanation },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AiLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Press it to see how AI was used. */
export const Default: Story = {};

export const Mark: Story = {
  name: 'Only a mark',
  args: { children: undefined },
};

export const WithLink: Story = {
  name: 'With a link',
  args: {
    children: (
      <>
        {explanation}
        <p>
          <Link href="#ai">How we use AI</Link>
        </p>
      </>
    ),
  },
};

/** The reminder is in plain text as well, because people may never press the label. */
export const OnASummary: Story = {
  name: 'On a summary',
  render: () => (
    <Stack gap={3}>
      <Stack direction="row" gap={3} align="center">
        <h3>What customers asked about</h3>
        <AiLabel label="AI: about this summary">{explanation}</AiLabel>
      </Stack>
      <p>Most questions were about changing a delivery date after an order has been sent.</p>
      <p>Written by AI. It can be wrong, so check anything important.</p>
    </Stack>
  ),
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Grid>
            <Stack direction="row" gap={3}>
              <AiLabel label={`AI: explanation on ${surface}`}>{explanation}</AiLabel>
              <AiLabel />
            </Stack>
            <Card title={`In a card on ${surface}`}>
              <Stack direction="row" gap={3}>
                <AiLabel label={`AI: explanation in a card on ${surface}`}>{explanation}</AiLabel>
                <AiLabel />
              </Stack>
            </Card>
          </Grid>
        </div>
      ))}
    </Stack>
  ),
};

const hidden = ['!dev', '!autodocs'];
const isOpen = (element: Element) => element.matches(':popover-open');

/** Opens, stays on the screen, and closes when it's pressed again. */
export const TestOpenAndClose: Story = {
  tags: hidden,
  play: async ({ canvas, canvasElement }) => {
    const button = canvas.getByRole('button', { name: 'AI: how this was made' });
    const panel = canvasElement.querySelector('.pl-ai-label__panel')!;
    await expect(isOpen(panel)).toBe(false);
    await userEvent.click(button);
    await expect(isOpen(panel)).toBe(true);
    const { left, right } = panel.getBoundingClientRect();
    await expect(left).toBeGreaterThanOrEqual(0);
    await expect(right).toBeLessThanOrEqual(window.innerWidth);
    await userEvent.click(button);
    await expect(isOpen(panel)).toBe(false);
  },
};

/** Keeps its size in a layout that stretches what's in it, and only the button has an outline. */
export const TestSizeAndOutline: Story = {
  tags: hidden,
  render: () => (
    <Stack>
      <AiLabel>{explanation}</AiLabel>
      <AiLabel />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const [button, mark] = canvasElement.querySelectorAll('.pl-ai-label');
    await expect(button.getBoundingClientRect().width).toBeLessThan(48);
    await expect(mark.getBoundingClientRect().width).toBeLessThan(48);
    await expect(getComputedStyle(mark).borderTopColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(button).borderTopColor).not.toBe('rgba(0, 0, 0, 0)');
  },
};

/** With several on a page, the panel opens beside the one that was pressed. */
export const TestSeveral: Story = {
  tags: hidden,
  render: () => (
    <Stack gap={12}>
      <AiLabel label="AI: first">{explanation}</AiLabel>
      <AiLabel label="AI: second">{explanation}</AiLabel>
      <AiLabel label="AI: third">{explanation}</AiLabel>
    </Stack>
  ),
  play: async ({ canvas, canvasElement }) => {
    const panels = canvasElement.querySelectorAll('.pl-ai-label__panel');
    for (const [i, name] of ['AI: first', 'AI: second'].entries()) {
      const button = canvas.getByRole('button', { name });
      await userEvent.click(button);
      await expect(isOpen(panels[i])).toBe(true);
      const gap = panels[i].getBoundingClientRect().top - button.getBoundingClientRect().bottom;
      await expect(gap).toBeGreaterThanOrEqual(0);
      await expect(gap).toBeLessThan(16);
    }
    await expect(isOpen(panels[0])).toBe(false);
  },
};
