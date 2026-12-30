import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import { Button } from '../Button/Button';
import { Stack } from '../Stack/Stack';
import { TextInput } from '../TextInput/TextInput';
import { Accordion, AccordionItem } from './Accordion';

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  subcomponents: { AccordionItem },
  args: {
    children: (
      <>
        <AccordionItem title="Changing a delivery date">
          <p>You can change the date until the day before delivery, from the order’s page.</p>
        </AccordionItem>
        <AccordionItem title="Returning something">
          <p>Send it back within 30 days. We refund you when it reaches us.</p>
          <p>Items made to order can’t be returned unless there’s something wrong with them.</p>
        </AccordionItem>
        <AccordionItem title="Paying in instalments">
          <p>Orders over £100 can be split into three monthly payments.</p>
        </AccordionItem>
      </>
    ),
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A description helps people choose a row, and a detail at the end lets them compare. */
export const WithDescriptions: Story = {
  name: 'With descriptions and details',
  args: {
    children: (
      <>
        <AccordionItem
          title="Design"
          description="Two people are waiting for a new laptop."
          meta="12 people"
        >
          <p>Led by Amara Osei. Meets on Mondays.</p>
        </AccordionItem>
        <AccordionItem
          title="Engineering"
          description="Everyone has what they need."
          meta="34 people"
        >
          <p>Led by Tomasz Nowak. Meets on Tuesdays.</p>
        </AccordionItem>
        <AccordionItem title="Support" description="One role is open." meta="9 people">
          <p>Led by Priya Shah. Meets every morning.</p>
        </AccordionItem>
      </>
    ),
  },
};

/** The row most people need can start open. */
export const StartsOpen: Story = {
  name: 'With a row that starts open',
  args: {
    children: (
      <>
        <AccordionItem title="What’s new" defaultOpen>
          <p>Reports now load twice as fast, and you can export them as a spreadsheet.</p>
        </AccordionItem>
        <AccordionItem title="Earlier this month">
          <p>You can invite people to a project by email.</p>
        </AccordionItem>
      </>
    ),
  },
};

export const OpenAll: Story = {
  name: 'With a button to open them all',
  args: { openAllButton: true },
};

/** On a narrow screen, details that don’t fit beside the title move under it. */
export const Narrow: Story = {
  name: 'In a narrow space',
  args: {
    children: (
      <>
        <AccordionItem title="Contract" meta="Signed on 4 December 2026" defaultOpen>
          <p>Stored at records.example.com/contracts/2026/december/a-very-long-file-name-indeed</p>
        </AccordionItem>
        <AccordionItem
          title="Checks on the right to work, and anything else needed before the first day"
          description="Waiting for one document."
          meta="2 of 3"
        >
          <p>Ask for a passport or a birth certificate.</p>
        </AccordionItem>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '18rem' }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const accordion = canvasElement.querySelector('.pl-accordion')!;
    await expect(accordion.scrollWidth).toBeLessThanOrEqual(accordion.clientWidth);
  },
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Accordion openAllButton>
            <AccordionItem
              title={`Open on ${surface}`}
              description="A sentence about it."
              meta="3 items"
              defaultOpen
            >
              <p>What the row opens to show.</p>
            </AccordionItem>
            <AccordionItem title={`Closed on ${surface}`} meta="No items">
              <p>Nothing here yet.</p>
            </AccordionItem>
          </Accordion>
        </div>
      ))}
    </Stack>
  ),
};

const hidden = ['!dev', '!autodocs'];
const rowsIn = (element: HTMLElement) => [
  ...element.querySelectorAll<HTMLDetailsElement>('.pl-accordion__item'),
];

/** Opening one row leaves the others as they were. */
export const TestOpenAndClose: Story = {
  tags: hidden,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const rows = rowsIn(canvasElement);
    const answer = canvas.getByText(/until the day before delivery/);
    await expect(answer).not.toBeVisible();
    await userEvent.click(canvas.getByText('Changing a delivery date'));
    await expect(answer).toBeVisible();
    await userEvent.click(canvas.getByText('Returning something'));
    await expect(rows.map((row) => row.open)).toEqual([true, true, false]);
    await userEvent.click(canvas.getByText('Changing a delivery date'));
    await expect(rows.map((row) => row.open)).toEqual([false, true, false]);
  },
};

/** The button follows the rows, however they were opened. */
export const TestOpenAll: Story = {
  tags: hidden,
  args: { openAllButton: true },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const rows = rowsIn(canvasElement);
    const button = canvas.getByRole('button', { name: 'Open all' });
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(canvas.getByText('Returning something'));
    await expect(button).toHaveTextContent('Open all');
    await userEvent.click(button);
    await expect(rows.every((row) => row.open)).toBe(true);
    await waitFor(() => expect(button).toHaveTextContent('Close all'));
    await expect(button).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(canvas.getByText('Returning something'));
    await waitFor(() => expect(button).toHaveTextContent('Open all'));
    await userEvent.click(button);
    await waitFor(() => expect(button).toHaveTextContent('Close all'));
    await userEvent.click(button);
    await expect(rows.some((row) => row.open)).toBe(false);
    await waitFor(() => expect(button).toHaveTextContent('Open all'));
  },
};

/** With every row open from the start, the button already offers to close them. */
export const TestStartsAllOpen: Story = {
  tags: hidden,
  args: {
    openAllButton: true,
    children: (
      <AccordionItem title="Only row" defaultOpen>
        <p>Open.</p>
      </AccordionItem>
    ),
  },
  play: async ({ canvas }) => {
    const button = await canvas.findByRole('button', { name: 'Close all' });
    await expect(button).toBeVisible();
    // Only a button with a menu open keeps its hover fill.
    await expect(getComputedStyle(button).backgroundSize).not.toBe('100% 100%');
  },
};

/** A change to the page never closes a row, or loses what was typed in one. */
export const TestKeepsState: Story = {
  tags: hidden,
  render: function KeepsState() {
    const [saves, setSaves] = useState(0);
    return (
      <Stack>
        <Accordion>
          <AccordionItem title="Billing address" meta={`Saved ${saves} times`}>
            <TextInput label="Street" name="street" />
          </AccordionItem>
          <AccordionItem title="Notes" defaultOpen={saves === 0}>
            <p>Leave it with a neighbour.</p>
          </AccordionItem>
        </Accordion>
        <Button onClick={() => setSaves(saves + 1)}>Save</Button>
      </Stack>
    );
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const rows = rowsIn(canvasElement);
    await userEvent.click(canvas.getByText('Billing address'));
    // The browser shows the row a frame after the click.
    const street = canvas.getByLabelText('Street');
    await waitFor(() => {
      street.focus();
      return expect(street).toHaveFocus();
    });
    await userEvent.type(street, '1 Quay Street');
    await expect(street).toHaveValue('1 Quay Street');
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(canvas.getByText('Saved 1 times')).toBeVisible();
    await expect(rows.map((row) => row.open)).toEqual([true, true]);
    await userEvent.click(canvas.getByText('Billing address'));
    await userEvent.click(canvas.getByText('Billing address'));
    await expect(street).toHaveValue('1 Quay Street');
  },
};

/** A form can open the row with a mistake in it, and move focus to the field straight away. */
export const TestShowsMistake: Story = {
  tags: hidden,
  render: function ShowsMistake() {
    const address = useRef<HTMLDetailsElement>(null);
    const street = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string>();
    return (
      <Stack>
        <Accordion>
          <AccordionItem ref={address} title="Billing address">
            <TextInput ref={street} label="Street" name="street" error={error} />
          </AccordionItem>
        </Accordion>
        <Button
          onClick={() => {
            setError('Enter a street.');
            if (address.current) address.current.open = true;
            street.current?.focus();
          }}
        >
          Save
        </Button>
      </Stack>
    );
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(rowsIn(canvasElement)[0].open).toBe(true);
    await expect(canvas.getByLabelText('Street')).toHaveFocus();
    await expect(canvas.getByText('Enter a street.')).toBeVisible();
  },
};

/** Closed, the arrow points the way the text runs. */
export const TestRightToLeft: Story = {
  tags: hidden,
  render: (args) => (
    <div dir="rtl">
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const arrow = canvasElement.querySelector('.pl-accordion__arrow')!;
    await expect(getComputedStyle(arrow).rotate).toBe('90deg');
    await userEvent.click(canvas.getByText('Changing a delivery date'));
    await waitFor(() => expect(getComputedStyle(arrow).rotate).toBe('0deg'));
  },
};
