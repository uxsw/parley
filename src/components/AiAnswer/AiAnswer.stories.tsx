import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import { PromptField } from '../PromptField/PromptField';
import { Stack } from '../Stack/Stack';
import { AiAnswer, type AiAnswerStatus } from './AiAnswer';

const about = (
  <p>AI wrote this from the last 30 days of support messages. No one on the team has checked it.</p>
);
const text =
  'Most questions were about changing a delivery date after an order has been sent. People also asked why a refund had not arrived, usually within three days of returning something.';

const meta = {
  title: 'Components/AiAnswer',
  component: AiAnswer,
  args: { status: 'done', about, children: <p>{text}</p> },
  argTypes: {
    about: { control: false },
    children: { control: false },
    title: { control: 'text' },
    note: { control: 'text' },
    waitingText: { control: 'text' },
    stoppedText: { control: 'text' },
    failedText: { control: 'text' },
  },
} satisfies Meta<typeof AiAnswer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Before the first word. */
export const Waiting: Story = { args: { status: 'waiting', children: undefined } };

/** The reminder is there from the first word. */
export const Writing: Story = {
  args: { status: 'writing', children: <p>{text.slice(0, 45)}</p> },
};

/** What was written stays. */
export const Stopped: Story = {
  args: { status: 'stopped', children: <p>{text.slice(0, 80)}</p> },
};

/** For an answer that broke off. If there was never a first word, use an Alert instead. */
export const Failed: Story = {
  args: { status: 'failed', children: <p>{text.slice(0, 80)}</p> },
};

/** Paragraphs, lists and inline code are spaced for you. */
export const ListsAndCode: Story = {
  name: 'Lists and code',
  args: {
    note: 'Written by AI from Parley’s documentation. Check it against the sections below.',
    children: (
      <>
        <p>
          Use <code>color.text.subtle</code> for secondary text. It works for:
        </p>
        <ul>
          <li>hints under a field</li>
          <li>dates and other details</li>
        </ul>
        <p>For anything people must read, use the default text colour.</p>
      </>
    ),
  },
};

/** With PromptField. The page says when AI starts and finishes, for people using a screen reader. */
export const WithPromptField: Story = {
  name: 'With PromptField',
  render: function Ask() {
    const words = text.split(' ');
    const [question, setQuestion] = useState('What are people asking about?');
    const [status, setStatus] = useState<AiAnswerStatus>();
    const [count, setCount] = useState(0);
    const working = status === 'waiting' || status === 'writing';

    // Stands in for a real answer arriving.
    useEffect(() => {
      if (!working) return;
      const timer = setTimeout(
        () => {
          setCount(count + 1);
          setStatus(count + 1 < words.length ? 'writing' : 'done');
        },
        status === 'waiting' ? 2000 : 60,
      );
      return () => clearTimeout(timer);
    }, [working, status, count, words.length]);

    return (
      <Stack gap={6}>
        <PromptField
          label="Your question"
          hint="AI answers from the last 30 days of support messages. It can get things wrong."
          value={question}
          onValueChange={setQuestion}
          onSend={() => {
            setCount(0);
            setStatus('waiting');
          }}
          working={working}
          onStop={() => setStatus('stopped')}
        />
        <p className="pl-visually-hidden" role="status">
          {working && 'AI is writing an answer…'}
          {status === 'done' && 'Answer ready.'}
          {status === 'stopped' && 'Stopped.'}
        </p>
        {status && (
          <AiAnswer status={status} about={about}>
            {count > 0 && <p>{words.slice(0, count).join(' ')}</p>}
          </AiAnswer>
        )}
      </Stack>
    );
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  render: (args) => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Stack gap={4}>
            <AiAnswer
              {...args}
              title={`Answer (${surface})`}
              aboutLabel={`AI: about the answer on ${surface}`}
            />
            <AiAnswer
              {...args}
              status="failed"
              title={`Failed (${surface})`}
              aboutLabel={`AI: about the failed answer on ${surface}`}
            >
              <p>{text.slice(0, 80)}</p>
            </AiAnswer>
          </Stack>
        </div>
      ))}
    </Stack>
  ),
};

const hidden = ['!dev', '!autodocs'];

/** From the question to the answer, with the reminder there from the first word. */
export const TestAnswering: Story = {
  ...WithPromptField,
  tags: hidden,
  play: async ({ canvas, canvasElement }) => {
    const content = () => canvasElement.querySelector('.pl-ai-answer__content')!;
    await userEvent.click(canvas.getByRole('button', { name: 'Send question' }));
    await expect(
      await canvas.findByText('AI is writing an answer…', { selector: '.pl-ai-answer p' }),
    ).toBeVisible();
    await expect(content()).toHaveAttribute('aria-busy', 'true');
    await expect(canvas.queryByText(/Written by AI/)).toBeNull();
    const height = content().getBoundingClientRect().height;

    await waitFor(() => expect(canvas.getByText(/Written by AI/)).toBeVisible(), { timeout: 4000 });
    await expect(canvasElement.querySelector('.pl-skeleton')).toBeNull();
    // The first words take the skeleton's room, so nothing below jumps.
    await expect(content().getBoundingClientRect().height).toBeCloseTo(height, 0);

    await userEvent.click(canvas.getByRole('button', { name: 'Stop writing' }));
    await expect(canvas.getByText('You stopped this answer.')).toBeVisible();
    await expect(canvas.getByText(/Written by AI/)).toBeVisible();
    await expect(content()).toHaveAttribute('aria-busy', 'false');
  },
};

/** Stopped, or failed, before the first word: no empty gap, and nothing to say about words that aren't there. */
export const TestNothingWritten: Story = {
  tags: hidden,
  render: (args) => (
    <Stack>
      <AiAnswer {...args} status="stopped" title="One" aboutLabel="AI: one">
        {[]}
      </AiAnswer>
      <AiAnswer {...args} status="failed" title="Two" aboutLabel="AI: two">
        {false}
      </AiAnswer>
      <AiAnswer {...args} status="writing" title="Three" aboutLabel="AI: three">
        {null}
      </AiAnswer>
    </Stack>
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByText(/Written by AI/)).toBeNull();
    await expect(canvas.getByText('You stopped this answer.')).toBeVisible();
    await expect(canvas.getByText(/Something went wrong/)).toBeVisible();
    // Only the one still being written holds its room.
    await expect(canvasElement.querySelectorAll('.pl-ai-answer__content')).toHaveLength(1);
    await expect(canvasElement.querySelectorAll('.pl-skeleton')).toHaveLength(1);
  },
};

/** A long name in code wraps, and everything stays inside the edge. */
export const TestNarrow: Story = {
  tags: hidden,
  render: (args) => (
    <div style={{ width: 256 }}>
      <AiAnswer {...args}>
        <p>
          Use <code>tokens.semantic.surfaceInverse.colorTextSubtleOnRaisedBackground</code> here.
        </p>
        <ul>
          <li>
            <code>tokens.semantic.surfaceInverse.colorTextSubtleOnRaisedBackground</code>
          </li>
        </ul>
        <p>A second paragraph.</p>
      </AiAnswer>
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    const answer = canvasElement.querySelector('.pl-ai-answer')!;
    const right = answer.getBoundingClientRect().right;
    await expect(answer.scrollWidth).toBeLessThanOrEqual(answer.clientWidth);
    for (const code of canvasElement.querySelectorAll('code'))
      await expect(code.getBoundingClientRect().right).toBeLessThan(right);
    await expect(canvas.getByRole('button').getBoundingClientRect().right).toBeLessThan(right);
    // Lists and paragraphs don't run together.
    const [first, list, last] = canvasElement.querySelector('.pl-ai-answer__content')!.children;
    await expect(list.getBoundingClientRect().top).toBeGreaterThan(
      first.getBoundingClientRect().bottom,
    );
    await expect(last.getBoundingClientRect().top).toBeGreaterThan(
      list.getBoundingClientRect().bottom,
    );
  },
};
