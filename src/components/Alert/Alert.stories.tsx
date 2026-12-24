import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { expect } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';
import { Alert } from './Alert';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    variant: 'info',
    title: 'Applications close on 31 January',
    children: 'You can save your progress and come back later.',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] },
    live: { control: 'inline-radio', options: [undefined, 'polite', 'assertive'] },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack gap={4}>
      <Alert title="Applications close on 31 January">You can save your progress.</Alert>
      <Alert variant="success" title="Application sent">
        We’ve emailed you a confirmation.
      </Alert>
      <Alert variant="warning" title="Your session will end soon">
        Save your answers to keep them.
      </Alert>
      <Alert variant="danger" title="There is a problem">
        <a href="#email">Enter an email address</a>
      </Alert>
    </Stack>
  ),
};

export const WithoutTitle: Story = {
  name: 'Without a title',
  args: { title: undefined, variant: 'success', children: 'Your changes have been saved.' },
};

/** One button or link that deals with the message. It moves underneath when there isn't room. */
export const WithAction: Story = {
  name: 'With an action',
  args: {
    variant: 'warning',
    title: undefined,
    children: 'Your trial ends in 3 days.',
    action: (
      <Button href="#plans" variant="secondary" size="sm">
        Upgrade plan
      </Button>
    ),
  },
};

function DismissibleDemo() {
  const [dismissed, setDismissed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  return (
    <Stack gap={4}>
      {!dismissed && (
        <Alert
          onDismiss={() => {
            setDismissed(true);
            heading.current?.focus();
          }}
        >
          You can now export reports as spreadsheets.
        </Alert>
      )}
      <h2 ref={heading} tabIndex={-1}>
        Reports
      </h2>
      {dismissed && (
        <div>
          <Button
            variant="secondary"
            onClick={() => {
              setDismissed(false);
              heading.current?.focus();
            }}
          >
            Show the alert again
          </Button>
        </div>
      )}
    </Stack>
  );
}

/**
 * For messages people can safely ignore. Focus moves to what comes next. Tested in tests/keyboard
 * rather than here: a play function would dismiss the alert as soon as the story opened.
 */
export const Dismissible: Story = {
  parameters: { controls: { disable: true } },
  render: () => <DismissibleDemo />,
};

function ArrivingDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <Stack gap={4}>
      <div>
        <Button onClick={() => setSaved(!saved)}>{saved ? 'Undo' : 'Save changes'}</Button>
      </div>
      {saved && (
        <Alert variant="success" live="polite" title="Changes saved">
          Everyone in your workspace can see them now.
        </Alert>
      )}
    </Stack>
  );
}

/** A live alert opens out from its icon. With reduced motion it simply appears. */
export const Arriving: Story = {
  name: 'Arriving (live)',
  parameters: { controls: { disable: true } },
  render: () => <ArrivingDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Changes saved');
  },
};

export const ErrorSummary: Story = {
  name: 'Error summary',
  args: {
    variant: 'danger',
    title: 'There is a problem',
    headingLevel: 2,
    children: (
      <ul>
        <li>
          <a href="#name">Enter your full name</a>
        </li>
        <li>
          <a href="#email">Enter an email address</a>
        </li>
      </ul>
    ),
  },
};

function ErrorSummaryFocusDemo() {
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState<string>();
  const summary = useRef<HTMLDivElement>(null);

  // On every failed attempt, not only the first.
  useEffect(() => {
    if (attempts) summary.current?.focus();
  }, [attempts]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (new FormData(event.currentTarget).get('name')) {
      setError(undefined);
      return;
    }
    setError('Enter your full name');
    setAttempts(attempts + 1);
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <Stack gap={4}>
        {error && (
          <Alert
            ref={summary}
            tabIndex={-1}
            variant="danger"
            title="There is a problem"
            headingLevel={2}
          >
            <ul>
              <li>
                <a href="#full-name">{error}</a>
              </li>
            </ul>
          </Alert>
        )}
        <TextInput
          id="full-name"
          name="name"
          label="Full name"
          autoComplete="name"
          required
          error={error}
        />
        <div>
          <Button type="submit" size="lg">
            Save and continue
          </Button>
        </div>
      </Stack>
    </form>
  );
}

/**
 * Submit it empty: focus moves to the summary, so it is read first. Tested in tests/keyboard rather
 * than here: a play function would take focus as soon as the story opened.
 */
export const ErrorSummaryFocus: Story = {
  name: 'Error summary, taking focus',
  parameters: { controls: { disable: true } },
  render: () => <ErrorSummaryFocusDemo />,
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Alert
            variant="warning"
            title="Your session will end soon"
            action={
              <Button variant="secondary" size="sm">
                Stay signed in
              </Button>
            }
            onDismiss={() => {}}
          >
            Save your answers to keep them.
          </Alert>
        </div>
      ))}
    </Stack>
  ),
};
