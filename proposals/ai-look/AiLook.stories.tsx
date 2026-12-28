import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button, Card, Stack, TextInput } from '../../src';
import { proposalDecorator } from '../../src/stories/proposal';
import { AiAnswer } from './AiAnswer';
import { AiLabel } from './AiLabel';
import { AskPage } from './AskPage';
import { PromptField, type PromptFieldProps } from './PromptField';
import { ABOUT, SAMPLES } from './samples';
import { Skeleton } from './Skeleton';
import './_ai-look.scss';

const meta = {
  title: 'Proposals/AI look',
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [
    (Story) => (
      <div className="sb-page">
        <Story />
      </div>
    ),
    proposalDecorator('ai-look'),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const [sample] = SAMPLES;

/** A prompt field that remembers what is typed. */
function Prompt(props: Partial<PromptFieldProps>) {
  const [value, setValue] = useState(props.value ?? '');
  return (
    <PromptField
      label="Your question"
      onSubmit={() => {}}
      {...props}
      value={value}
      onValueChange={setValue}
    />
  );
}

/** The Ask page's form and answer today, and with the AI look. */
export const Comparison: Story = {
  render: () => (
    <div className="sb-compare">
      <Stack gap={4}>
        <strong>Current</strong>
        <TextInput label="Your question" defaultValue={sample.question} />
        <div>
          <Button size="lg">Ask</Button>
        </div>
        <Stack direction="row" gap={2}>
          {SAMPLES.slice(1).map((s) => (
            <Button key={s.question} variant="secondary" size="sm">
              {s.question}
            </Button>
          ))}
        </Stack>
        <Card title="Answer">
          <p>{sample.answer}</p>
          <p>Written by Claude from Parley’s documentation. It can be wrong.</p>
        </Card>
      </Stack>
      <Stack gap={4}>
        <strong>Proposed</strong>
        <Prompt value={sample.question} />
        <Stack direction="row" gap={2}>
          {SAMPLES.slice(1).map((s) => (
            <Button key={s.question} variant="secondary" size="sm" shape="round">
              {s.question}
            </Button>
          ))}
        </Stack>
        <AiAnswer status="done" about={ABOUT}>
          <p>{sample.answer}</p>
        </AiAnswer>
      </Stack>
    </div>
  ),
};

/** The whole page, working. The answers are samples: press a suggestion, or type anything. */
export const AskPageDemo: Story = {
  name: 'Ask page: try it',
  render: () => (
    <div className="sb-ask">
      <AskPage />
    </div>
  ),
};

/** Without the password, people still see that AI is involved, and why that needs one. */
export const AskPageLocked: Story = {
  name: 'Ask page: without the password',
  render: () => (
    <div className="sb-ask">
      <AskPage locked />
    </div>
  ),
};

/** Still at rest. Click into it to see the edge sweep once. */
export const PromptFieldDefault: Story = {
  name: 'Prompt field',
  render: () => <Prompt />,
};

/** AI is working: the edge moves, and the send button is now Stop. */
export const PromptFieldWorking: Story = {
  name: 'Prompt field: working',
  render: () => <Prompt value={sample.question} working />,
};

/** An error replaces the gradient, so there is never any doubt which one it is. */
export const PromptFieldError: Story = {
  name: 'Prompt field: error',
  render: () => <Prompt error="Enter a question." />,
};

/** Grows with a longer question, up to six lines. */
export const PromptFieldLong: Story = {
  name: 'Prompt field: long question',
  render: () => (
    <Prompt value="We have a settings page where people can turn on email notifications, choose how often they arrive and pick which projects they cover. Some of those should save straight away and some only when the form is saved. Which components should each of them use, and how do I make it clear which is which?" />
  ),
};

/** In another product, with nothing in it about Parley or Polly. */
export const AnotherProduct: Story = {
  name: 'Prompt field: another product',
  render: () => (
    <Prompt
      label="Ask about this report"
      hint="AI answers from the figures in this report. Check them before you share them."
    />
  ),
};

/** Every stage of an answer. The label and the reminder are there from the first word. */
export const AnswerStates: Story = {
  name: 'Answer: every stage',
  render: () => (
    <Stack gap={4}>
      <AiAnswer title="Waiting" status="waiting" about={ABOUT} />
      <AiAnswer title="Writing" status="writing" about={ABOUT}>
        <p>{sample.answer.slice(0, 96)}</p>
      </AiAnswer>
      <AiAnswer title="Done" status="done" about={ABOUT}>
        <p>{sample.answer}</p>
      </AiAnswer>
      <AiAnswer title="Stopped" status="stopped" about={ABOUT}>
        <p>{sample.answer.slice(0, 96)}</p>
      </AiAnswer>
    </Stack>
  ),
};

/** Press it for a short explanation. */
export const Label: Story = {
  name: 'AI label',
  render: () => <AiLabel>{ABOUT}</AiLabel>,
};

/** Neutral, because it can stand in for any text and not only AI's. */
export const SkeletonLines: Story = {
  name: 'Skeleton',
  render: () => (
    <Stack gap={6}>
      <Skeleton lines={1} />
      <Skeleton />
      <Skeleton lines={5} />
    </Stack>
  ),
};

/** Every surface, to check the gradient and the label on each. */
export const OnEverySurface: Story = {
  name: 'On every surface',
  render: () => (
    <Stack gap={3}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Prompt label={`Your question (${surface})`} />
          <AiAnswer title={`Answer (${surface})`} status="done" about={ABOUT}>
            <p>{SAMPLES[2].answer}</p>
          </AiAnswer>
          <AiAnswer title={`Waiting (${surface})`} status="waiting" about={ABOUT} />
        </div>
      ))}
    </Stack>
  ),
};

// Tests, kept out of the sidebar so the stories people see stay still.

export const TestAskAndAnswer: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AskPage wait={20} pace={0} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Your question' });
    await userEvent.click(input);
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByText('Enter a question.')).toBeVisible();
    await expect(input).toHaveAttribute('aria-invalid', 'true');

    await userEvent.type(input, 'One{Shift>}{Enter}{/Shift}two');
    await expect(input).toHaveValue('One\ntwo');
    await userEvent.clear(input);
    await userEvent.type(input, 'Which token is for secondary text?{Enter}');
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Answer ready'));
    await expect(canvas.getByText(/Use color.text.subtle/)).toBeVisible();
    await expect(canvas.getByText(/Written by AI/)).toBeVisible();
    await expect(input).toHaveFocus();
  },
};

export const TestStop: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AskPage wait={60_000} />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: SAMPLES[0].question }));
    await expect(canvas.getByRole('textbox')).toHaveFocus();
    await expect(canvas.getByRole('status')).toHaveTextContent('AI is writing an answer');
    await userEvent.click(canvas.getByRole('button', { name: 'Stop writing' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Stopped');
    await expect(canvas.getByRole('button', { name: 'Send question' })).toHaveFocus();
  },
};

export const TestLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AiLabel>{ABOUT}</AiLabel>,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const button = page.getByRole('button', { name: 'AI: about this answer' });
    await userEvent.click(button);
    await expect(await page.findByRole('dialog')).toHaveTextContent('An AI model wrote this');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(button).toHaveFocus());
  },
};
