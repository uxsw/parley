import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Email } from '@carbon/icons-react';
import { expect, userEvent, waitFor } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { TextInput } from './TextInput';

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  args: { label: 'Full name', size: 'lg', disabled: false, readOnly: false },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: false },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  name: 'With a hint',
  args: {
    label: 'Email address',
    type: 'email',
    hint: 'We’ll only use this to send your receipt',
    autoComplete: 'email',
  },
};

export const WithError: Story = {
  name: 'With an error',
  // The error is announced with the field and marks it invalid.
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email address' });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(/Error: Enter an email address/);
  },
  args: {
    label: 'Email address',
    type: 'email',
    defaultValue: 'jo@',
    error: 'Enter an email address in the correct format, like name@example.com',
  },
};

export const WithIcon: Story = {
  name: 'With an icon',
  args: { label: 'Email address', type: 'email', autoComplete: 'email', icon: <Email /> },
};

export const Search: Story = {
  args: { label: 'Search orders', type: 'search', name: 'q' },
  // The clear button is only there when there is something to clear.
  play: async ({ canvas }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search orders' });
    await expect(canvas.queryByRole('button', { name: 'Clear search' })).toBeNull();
    await userEvent.type(input, 'invoice');
    await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
    await expect(canvas.queryByRole('button', { name: 'Clear search' })).toBeNull();
  },
};

const ORDERS = ['Desk lamp', 'Desk chair', 'Bookcase', 'Floor lamp'];

function OrderSearch() {
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const search = query.trim();
  const found = ORDERS.filter((order) => order.toLowerCase().includes(search.toLowerCase()));
  const result = !search
    ? ''
    : found.length
      ? `${found.length} of ${ORDERS.length} orders`
      : `No orders match “${search}”. Check the spelling or try fewer words.`;

  // The list changes straight away. The message waits for a pause, so it isn't announced on every key.
  useEffect(() => {
    const timer = setTimeout(() => setMessage(result), 500);
    return () => clearTimeout(timer);
  }, [result]);

  return (
    <Stack gap={4}>
      <search>
        <TextInput
          label="Search orders"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </search>
      <p role="status">{message}</p>
      <ul aria-label="Orders">
        {found.map((order) => (
          <li key={order}>{order}</li>
        ))}
      </ul>
    </Stack>
  );
}

export const FilteringAList: Story = {
  name: 'Filtering a list',
  render: () => <OrderSearch />,
};

export const FilteringAListTest: Story = {
  ...FilteringAList,
  // Storybook runs play as soon as a story opens, so this copy is only for npm test.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search orders' });
    // Testing Library doesn't know the role of <search> yet, so look for the element.
    await expect(canvasElement.querySelector('search')).toContainElement(input);
    await expect(input).toHaveAttribute('enterkeyhint', 'search');
    await userEvent.type(input, 'lamp');
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('2 of 4 orders'));
    await userEvent.type(input, 'x');
    await expect(canvas.queryAllByRole('listitem')).toHaveLength(0);
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('No orders match'));
    await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    autoComplete: 'current-password',
    defaultValue: 'correct horse',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Password');
    const show = canvas.getByRole('button', { name: 'Show password' });
    await userEvent.click(show);
    await expect(input).toHaveAttribute('type', 'text');
    await expect(show).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(show);
    await expect(input).toHaveAttribute('type', 'password');
  },
};

export const Numeric: Story = {
  name: 'Numbers',
  args: {
    label: 'Account number',
    hint: 'Must be between 6 and 8 digits long',
    inputMode: 'numeric',
    autoComplete: 'off',
  },
};

export const ReadOnly: Story = {
  name: 'Read only',
  args: { label: 'Reference number', defaultValue: 'HDJ2123F', readOnly: true },
};

export const Disabled: Story = {
  args: { label: 'Account number', defaultValue: '12345678', disabled: true },
};

export const Sizes: Story = {
  render: () => (
    <Stack gap={4}>
      <TextInput label="Small" type="search" size="sm" defaultValue="Invoice" />
      <TextInput label="Medium" type="search" size="md" defaultValue="Invoice" />
      <TextInput label="Large" type="search" defaultValue="Invoice" />
    </Stack>
  ),
};

export const WithButton: Story = {
  name: 'Next to a button',
  render: () => (
    <Stack direction="row" gap={3} style={{ alignItems: 'end' }}>
      <div style={{ flex: 1 }}>
        <TextInput label="Postcode" autoComplete="postal-code" />
      </div>
      <Button size="lg">Find address</Button>
    </Stack>
  ),
};

function EmailForm() {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const check = (value: string) =>
    /^\S+@\S+\.\S+$/.test(value.trim())
      ? undefined
      : 'Enter an email address in the correct format, like name@example.com';

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const problem = check(input.current?.value ?? '');
    setError(problem);
    if (problem) input.current?.focus();
  };

  return (
    <form noValidate onSubmit={submit}>
      <Stack gap={4}>
        <TextInput
          ref={input}
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          error={error}
          // On leaving the field, if anything was typed. Then, only to clear the error once it's fixed.
          onBlur={(event) => event.target.value && setError(check(event.target.value))}
          onChange={(event) => error && !check(event.target.value) && setError(undefined)}
        />
        <Stack direction="row">
          <Button type="submit" size="lg">
            Continue
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}

export const CheckingAnAnswer: Story = {
  name: 'Checking an answer',
  render: () => <EmailForm />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email address' });
    await userEvent.type(input, 'jo@');
    await expect(input).toHaveAttribute('aria-invalid', 'false');
    await userEvent.tab();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(input, 'example.com');
    await expect(input).toHaveAttribute('aria-invalid', 'false');
    await userEvent.clear(input);
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveFocus();
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <TextInput label="Full name" hint="As it appears on your passport" />
          <TextInput label="Email address" defaultValue="jo@" error="Enter a valid email address" />
          <TextInput label="Search orders" type="search" defaultValue="Invoice" />
          <TextInput label="Reference number" defaultValue="HDJ2123F" readOnly />
          <TextInput label="Account number" defaultValue="12345678" disabled />
        </div>
      ))}
    </Stack>
  ),
};
