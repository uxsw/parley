import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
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

/** A live alert opens out from its icon block. With reduced motion it simply appears. */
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

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Alert variant="warning" title="Your session will end soon">
            Save your answers to keep them.
          </Alert>
        </div>
      ))}
    </Stack>
  ),
};
