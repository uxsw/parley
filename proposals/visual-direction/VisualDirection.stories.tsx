import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
// The typefaces on trial, self-hosted like Parley's own. All under the SIL Open Font License.
import '@fontsource/young-serif/400.css';
import '@fontsource-variable/besley/wght.css';
import '@fontsource-variable/libre-franklin/wght.css';
import '@fontsource-variable/eczar/wght.css';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import { Button, Link, Stack } from '../../src';
import { Dashboard } from '../../src/specimens/Specimens.stories';
import { proposalDecorator } from '../../src/stories/proposal';
import { PAIRINGS, TrialHome, Typeface, TypefaceSwitcher, type Pairing } from './Trial';
import './_visual-direction.scss';

const meta = {
  title: 'Proposals/Visual direction',
  component: Typeface,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  parameters: { bleed: true },
  decorators: [proposalDecorator('visual-direction')],
  args: { pairing: 'young-serif', children: null },
  argTypes: {
    pairing: { control: 'select', options: PAIRINGS.map(({ id }) => id) },
    children: { table: { disable: true } },
  },
} satisfies Meta<typeof Typeface>;

export default meta;
type Story = StoryObj<typeof meta>;

function SwitchableHome({ start }: { start: Pairing }) {
  const [pairing, setPairing] = useState(start);
  return (
    <Typeface pairing={pairing}>
      <TrialHome />
      <TypefaceSwitcher value={pairing} onValueChange={setPairing} />
    </Typeface>
  );
}

/** The loud end: a home page for Parley. Switch typeface with the bar at the bottom. */
export const Home: Story = {
  render: ({ pairing }) => <SwitchableHome key={pairing} start={pairing} />,
};

/** The same page after someone has used it: the parrot, a question, the form and the switcher. */
export const Used: Story = {
  name: 'Home, after some clicking',
  render: Home.render,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Press the parrot' }));
    await expect(canvas.getByText('Hello. Hello.')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Is there a carousel?' }));
    await waitFor(() => expect(canvas.getByText(/There are 16 components/)).toBeVisible());
    await userEvent.type(canvas.getByRole('textbox', { name: 'What’s your name?' }), 'Jo');
    await userEvent.click(canvas.getByRole('button', { name: 'Say hello' }));
    await expect(canvas.getByText('Jo? Jo? Hello, Jo.')).toBeVisible();
    await userEvent.click(canvas.getByRole('radio', { name: /Besley/ }));
    await expect(canvas.getByRole('radio', { name: /Besley/ })).toBeChecked();
  },
};

/** The four pairings with the same words: a headline, reading text, controls and figures. */
export const Comparison: Story = {
  name: 'Typefaces compared',
  render: () => (
    <div className="pl-trial-faces">
      {PAIRINGS.map(({ id, heading, text }, i) => (
        <Typeface key={id} pairing={id}>
          <section
            className="pl-trial-faces__item"
            data-surface={(['sky', 'gold', 'leaf', 'subtle'] as const)[i]}
            aria-label={heading}
          >
            <p>
              {heading} with {text}
            </p>
            <h2 className="pl-trial-faces__title">A design system that talks back</h2>
            <p>
              Rotate keys on a schedule, not only when something goes wrong. Set an expiry when you
              create a key, and <Link href="#remind">we’ll remind you</Link> before it lapses.
            </p>
            <h3>128 deployments, 95% passed, 2m 14s</h3>
            <Stack direction="row" gap={3}>
              <Button>New deployment</Button>
              <Button variant="secondary">Export</Button>
            </Stack>
          </section>
        </Typeface>
      ))}
    </div>
  ),
};

/** The quiet end: the existing Dashboard specimen, with the trial's type and fewer beaks. */
export const QuietEnd: Story = {
  name: 'Dashboard, at the quiet end',
  render: ({ pairing }, context) => (
    <Typeface pairing={pairing}>{Dashboard.render?.({}, context as never)}</Typeface>
  ),
};
