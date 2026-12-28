import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Grid } from '../Grid/Grid';
import { Stack } from '../Stack/Stack';
import { PromptField, type PromptFieldProps } from './PromptField';

const question = 'Which token is for secondary text?';

/** The page keeps the question, as yours would. */
function Example({ value = '', ...props }: PromptFieldProps) {
  const [typed, setTyped] = useState(value);
  return <PromptField {...props} value={typed} onValueChange={setTyped} />;
}

const meta = {
  title: 'Components/PromptField',
  component: PromptField,
  args: {
    label: 'Your question',
    value: '',
    onValueChange: fn(),
    onSend: fn(),
    onStop: fn(),
  },
  argTypes: { value: { control: false }, ref: { control: false } },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof PromptField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Still at rest. Click into it to see the edge sweep once. */
export const Default: Story = {};

/** AI is working: the edge moves, and the send button is now Stop. */
export const Working: Story = { args: { value: question, working: true } };

/** An error replaces the gradient, so there is never any doubt which one it is. */
export const WithError: Story = {
  name: 'Error',
  args: { error: 'Enter a question.' },
};

/** Grows with a longer question, up to six lines. */
export const LongQuestion: Story = {
  name: 'Long question',
  args: {
    value:
      'We have a settings page where people can turn on email notifications, choose how often they arrive and pick which projects they cover. Some of those should save straight away and some only when the form is saved. Which components should each of them use, and how do I make it clear which is which?',
  },
};

/** The hint says what AI answers from. */
export const AboutAReport: Story = {
  name: 'About a report',
  args: {
    label: 'Ask about this report',
    hint: 'AI answers from the figures in this report. Check them before you share them.',
  },
};

/** Examples are plain buttons, because pressing one is not AI. */
export const WithSuggestions: Story = {
  name: 'With suggestions',
  render: function Suggestions(args) {
    const [typed, setTyped] = useState('');
    return (
      <Stack gap={3}>
        <PromptField {...args} value={typed} onValueChange={setTyped} />
        <Stack direction="row" gap={2}>
          {[question, 'When do I use a Dialog?'].map((suggestion) => (
            <Button
              key={suggestion}
              variant="secondary"
              size="sm"
              shape="round"
              onClick={() => setTyped(suggestion)}
            >
              {suggestion}
            </Button>
          ))}
        </Stack>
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
          <Grid min="lg">
            <Example {...args} label={`Your question (${surface})`} />
            <Card title="In a card">
              <Example {...args} label={`Your question (card on ${surface})`} />
            </Card>
          </Grid>
        </div>
      ))}
    </Stack>
  ),
};

const hidden = ['!dev', '!autodocs'];

/** The button sends the question. */
export const TestSend: Story = {
  tags: hidden,
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Your question' });
    await expect(input).toHaveAccessibleDescription(/AI writes the answers/);
    await userEvent.type(input, question);
    await userEvent.click(canvas.getByRole('button', { name: 'Send question' }));
    await expect(args.onSend).toHaveBeenCalledOnce();
    await expect(args.onSend).toHaveBeenCalledWith(question);
    await expect(args.onStop).not.toHaveBeenCalled();
  },
};

/** While AI is working the same button stops it, and Enter does nothing. */
export const TestStop: Story = {
  tags: hidden,
  args: { value: question, working: true },
  play: async ({ args, canvas }) => {
    await userEvent.type(canvas.getByRole('textbox'), '{Enter}');
    await expect(args.onSend).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Stop writing' }));
    await expect(args.onStop).toHaveBeenCalledOnce();
    await expect(args.onSend).not.toHaveBeenCalled();
  },
};

/** A double click on Send must not stop the answer it has just asked for. */
export const TestDoubleClick: Story = {
  tags: hidden,
  render: function DoubleClick(args) {
    const [working, setWorking] = useState(false);
    return (
      <Example
        {...args}
        working={working}
        onSend={(value) => {
          args.onSend(value);
          setWorking(true);
        }}
      />
    );
  },
  play: async ({ args, canvas }) => {
    await userEvent.dblClick(canvas.getByRole('button', { name: 'Send question' }));
    await expect(args.onSend).toHaveBeenCalledOnce();
    await expect(args.onStop).not.toHaveBeenCalled();
    await expect(canvas.getByRole('button', { name: 'Stop writing' })).toHaveFocus();
  },
};

/** The error is announced with the field. */
export const TestError: Story = {
  tags: hidden,
  args: { error: 'Enter a question.' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox');
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription(/Enter a question\./);
  },
};
