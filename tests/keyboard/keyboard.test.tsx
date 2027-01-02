// Every keyboard behaviour the component guidance promises, tested with real key presses.
// Story tests simulate keys, which can't trigger what the browser itself does, such as Escape
// closing a native <dialog> or arrow keys moving between native radios. These can.

import { createRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import '../../src/styles/parley.scss';
import {
  Accordion,
  AccordionItem,
  AiLabel,
  Alert,
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  Combobox,
  Dialog,
  Footer,
  Header,
  Link,
  Menu,
  PromptField,
  RadioGroup,
  Select,
  Showcase,
  Stat,
  StatGroup,
  Switch,
  Table,
  TableCell,
  TableHeader,
  Tabs,
  Textarea,
  TextInput,
} from '../../src';

let root: Root;
let container: HTMLElement;

beforeEach(() => {
  container = document.body.appendChild(document.createElement('div'));
  root = createRoot(container);
});

afterEach(() => {
  root.unmount();
  container.remove();
});

const render = (ui: React.ReactNode) => flushSync(() => root.render(ui));
const button = (name: string) => page.getByRole('button', { name, exact: true });

describe('Dialog', () => {
  function DeleteDraft({ onDelete }: { onDelete: () => void }) {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open
        </Button>
        <Button variant="secondary">Behind</Button>
        <Dialog
          open={open}
          onClose={close}
          title="Delete this draft?"
          footer={
            <>
              <Button variant="secondary" autoFocus onClick={close}>
                Keep draft
              </Button>
              <Button variant="danger" onClick={onDelete}>
                Delete draft
              </Button>
            </>
          }
        />
      </>
    );
  }

  const dialog = page.getByRole('dialog', { name: 'Delete this draft?' });

  async function openWithKeyboard() {
    await userEvent.keyboard('{Tab}');
    await expect.element(button('Open')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(dialog).toBeVisible();
  }

  test('starts on the safe choice, so Enter does not delete', async () => {
    const onDelete = vi.fn();
    render(<DeleteDraft onDelete={onDelete} />);
    // Twice: focus must go to the safe choice every time, not only the first.
    for (let i = 0; i < 2; i++) {
      (document.activeElement as HTMLElement).blur();
      button('Open').element().focus();
      await userEvent.keyboard('{Enter}');
      await expect.element(button('Keep draft')).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect.element(dialog).not.toBeInTheDocument();
    }
    expect(onDelete).not.toHaveBeenCalled();
  });

  test('plain HTML starts on the button with autofocus', async () => {
    // React drops a lowercase autofocus, so this is real HTML, as in the guidance.
    container.innerHTML = `
      <button commandfor="delete" command="show-modal">Open</button>
      <dialog class="pl-dialog" id="delete" aria-label="Delete this draft?">
        <form method="dialog">
          <button value="delete">Delete draft</button>
          <button value="cancel" autofocus>Keep draft</button>
        </form>
      </dialog>`;
    await openWithKeyboard();
    await expect.element(button('Keep draft')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(container.querySelector('dialog')!.returnValue).toBe('cancel');
  });

  test('Escape closes it and focus returns to the button that opened it', async () => {
    render(<DeleteDraft onDelete={() => {}} />);
    await openWithKeyboard();
    await userEvent.keyboard('{Escape}');
    await expect.element(dialog).not.toBeInTheDocument();
    await expect.element(button('Open')).toHaveFocus();
  });

  test('Tab never reaches the page behind', async () => {
    render(<DeleteDraft onDelete={() => {}} />);
    await openWithKeyboard();
    const behind = button('Behind').query() ?? container.querySelectorAll('button')[1];
    for (let i = 0; i < 6; i++) {
      await userEvent.keyboard('{Tab}');
      expect(document.activeElement).not.toBe(behind);
    }
  });

  test.each([
    ['TextInput', <TextInput key="i" label="Name" autoFocus />],
    ['Textarea', <Textarea key="t" label="Name" autoFocus />],
  ])('starts on a %s with autoFocus', async (_name, field) => {
    const ui = (open: boolean) => (
      <Dialog open={open} onClose={() => {}} title="Rename file">
        {field}
      </Dialog>
    );
    render(ui(false));
    render(ui(true));
    await expect.element(page.getByRole('textbox', { name: 'Name' })).toHaveFocus();
  });

  const fruit = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
  ];

  function EditFruit({ onClose = () => {} }: { onClose?: () => void }) {
    const [open, setOpen] = useState(true);
    return (
      <Dialog
        open={open}
        onClose={() => {
          onClose();
          setOpen(false);
        }}
        title="Edit fruit"
      >
        <TextInput label="Name" autoFocus defaultValue="Annual report" />
        <Select label="Fruit" options={fruit} />
        <Combobox label="Search fruit" options={fruit} />
      </Dialog>
    );
  }
  const editFruit = page.getByRole('dialog', { name: 'Edit fruit' });

  // The list has to open inside the dialog: everything outside it is inert.
  test('Select works inside it, and Escape closes the list before the dialog', async () => {
    render(<EditFruit />);
    const select = page.getByRole('combobox', { name: 'Fruit', exact: true });
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(page.getByRole('option', { name: 'Apple' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(page.getByRole('option', { name: 'Banana' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(select).toHaveTextContent('Banana');
    await expect.element(select).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    await expect.element(page.getByRole('option', { name: 'Banana' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(page.getByRole('option', { name: 'Banana' })).not.toBeInTheDocument();
    await expect.element(editFruit).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(editFruit).not.toBeInTheDocument();
  });

  test('Combobox works inside it, and Escape closes the list before the dialog', async () => {
    render(<EditFruit />);
    const combobox = page.getByRole('combobox', { name: 'Search fruit' });
    await userEvent.keyboard('{Tab}{Tab}ban');
    // A real click fails if anything covers the option.
    await userEvent.click(page.getByRole('option', { name: 'Banana' }));
    await expect.element(combobox).toHaveValue('Banana');

    await userEvent.keyboard('{ArrowDown}');
    await expect.element(page.getByRole('option', { name: 'Apple' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(page.getByRole('option', { name: 'Apple' })).not.toBeInTheDocument();
    await expect.element(editFruit).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(editFruit).not.toBeInTheDocument();
  });

  test('a click on the backdrop closes it, but dragging out of a field does not', async () => {
    const onClose = vi.fn();
    render(<EditFruit onClose={onClose} />);
    await expect.element(editFruit).toBeVisible();
    const input = page.getByRole('textbox', { name: 'Name' });
    await userEvent.dragAndDrop(input, document.documentElement, {
      targetPosition: { x: 2, y: 2 },
      force: true,
    });
    await expect.element(editFruit).toBeVisible();
    expect(onClose).not.toHaveBeenCalled();

    await userEvent.click(document.documentElement, { position: { x: 2, y: 2 }, force: true });
    await expect.element(editFruit).not.toBeInTheDocument();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('stays open while busy, and whenever the page keeps it open', async () => {
    const onClose = vi.fn();
    const ui = (busy: boolean) => (
      <Dialog open onClose={onClose} busy={busy} title="Edit fruit">
        <TextInput label="Name" autoFocus />
      </Dialog>
    );
    render(ui(true));
    await expect.element(editFruit).toBeVisible();
    // More than once: browsers don't let a page prevent every Escape.
    await userEvent.keyboard('{Escape}{Escape}{Escape}');
    await expect.element(editFruit).toBeVisible();
    expect(onClose).not.toHaveBeenCalled();

    render(ui(false));
    await userEvent.keyboard('{Escape}{Escape}{Escape}');
    await expect.element(editFruit).toBeVisible();
    expect(onClose).toHaveBeenCalled();
  });

  test('onClose is only for people closing it, not for the page closing it', async () => {
    const onClose = vi.fn();
    const ui = (open: boolean) => <Dialog open={open} onClose={onClose} title="Edit fruit" />;
    render(ui(true));
    await expect.element(editFruit).toBeVisible();
    render(ui(false));
    await expect.element(editFruit).not.toBeInTheDocument();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(onClose).not.toHaveBeenCalled();
  });

  test('a form with method="dialog" closes it, and calls onClose once', async () => {
    const onClose = vi.fn();
    function Rename() {
      const [open, setOpen] = useState(true);
      return (
        <Dialog
          open={open}
          onClose={() => {
            onClose();
            setOpen(false);
          }}
          title="Edit fruit"
        >
          <form method="dialog">
            <TextInput label="Name" autoFocus />
          </form>
        </Dialog>
      );
    }
    render(<Rename />);
    await expect.element(page.getByRole('textbox', { name: 'Name' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(editFruit).not.toBeInTheDocument();
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
  });

  test('a long body can be reached and scrolled with the keyboard', async () => {
    render(
      <Dialog open onClose={() => {}} title="Terms of use">
        {Array.from({ length: 60 }, (_, i) => (
          <p key={i}>Paragraph {i + 1}</p>
        ))}
      </Dialog>,
    );
    const body = page.getByRole('group', { name: 'Terms of use' });
    await expect.element(body).toBeVisible();
    await userEvent.keyboard('{Tab}');
    await expect.element(body).toHaveFocus();
    await userEvent.keyboard('{End}');
    await vi.waitFor(() => expect(body.element().scrollTop).toBeGreaterThan(0));
  });
});

describe('TextInput', () => {
  test('Escape clears a search, and the next Escape closes the dialog around it', async () => {
    const onChange = vi.fn();
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Find an order">
        <TextInput
          label="Search orders"
          type="search"
          autoFocus
          onChange={(event) => onChange(event.target.value)}
        />
      </Dialog>,
    );
    const input = page.getByRole('searchbox', { name: 'Search orders' });
    await expect.element(input).toHaveFocus();
    await userEvent.keyboard('ab');
    await userEvent.keyboard('{Escape}');
    await expect.element(input).toHaveValue('');
    expect(onChange).toHaveBeenLastCalledWith('');
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(onClose).toHaveBeenCalled());
  });

  test('Tab reaches the clear button only when there is something to clear', async () => {
    render(
      <>
        <TextInput label="Search orders" type="search" />
        <Button>Next</Button>
      </>,
    );
    const input = page.getByRole('searchbox', { name: 'Search orders' });
    await userEvent.keyboard('{Tab}{Tab}');
    await expect.element(page.getByRole('button', { name: 'Next' })).toHaveFocus();
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}a{Tab}');
    await expect.element(page.getByRole('button', { name: 'Clear search' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(input).toHaveValue('');
    await expect.element(input).toHaveFocus();
  });

  test('Space shows a password, and submitting hides it again', async () => {
    render(
      <form onSubmit={(event) => event.preventDefault()}>
        <TextInput label="Password" type="password" />
      </form>,
    );
    const input = container.querySelector('input')!;
    await userEvent.keyboard('{Tab}secret{Tab}');
    await expect.element(page.getByRole('button', { name: 'Show password' })).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(input.type).toBe('text');
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}{Enter}');
    await vi.waitFor(() => expect(input.type).toBe('password'));
    expect(input.value).toBe('secret');
  });
});

describe('Textarea', () => {
  test('Enter starts a new line without submitting, and Tab moves on', async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Textarea label="Message" />
        <Button type="submit">Send</Button>
      </form>,
    );
    await userEvent.keyboard('{Tab}Hello{Enter}there{Tab}');
    await expect.element(page.getByRole('textbox')).toHaveValue('Hello\nthere');
    await expect.element(page.getByRole('button', { name: 'Send' })).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('keeps everything typed past the limit, and says how much is too many', async () => {
    render(<Textarea label="Message" characterLimit={10} />);
    const field = page.getByRole('textbox');
    await expect.element(field).toHaveAccessibleDescription('Up to 10 characters');
    await userEvent.keyboard('{Tab}Hello ther');
    await expect.element(field).toHaveAccessibleDescription('0 characters left');
    await expect.element(field).toHaveAttribute('aria-invalid', 'false');
    await userEvent.keyboard('e');
    await expect.element(field).toHaveValue('Hello there');
    await expect.element(field).toHaveAccessibleDescription('1 character too many');
    await expect.element(field).toHaveAttribute('aria-invalid', 'true');
    // Said once typing pauses, not with each letter.
    const live = container.querySelector('.pl-visually-hidden[aria-live]')!;
    expect(live.textContent).toBe('');
    await vi.waitFor(() => expect(live.textContent).toBe('1 character too many'), 3000);
  });
});

describe('Select', () => {
  const onValueChange = vi.fn();
  const trigger = page.getByRole('combobox', { name: 'Where do you live?' });
  const option = (name: string) => page.getByRole('option', { name, exact: true });

  beforeEach(async () => {
    onValueChange.mockClear();
    render(
      <Select
        label="Where do you live?"
        placeholder="Choose a country"
        onValueChange={onValueChange}
        options={[
          { value: 'england', label: 'England' },
          { value: 'scotland', label: 'Scotland' },
          { value: 'wales', label: 'Wales' },
        ]}
      />,
    );
    await userEvent.keyboard('{Tab}');
    await expect.element(trigger).toHaveFocus();
  });

  test('arrow keys move through the options and Enter chooses one', async () => {
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(option('England')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(option('Scotland')).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    await expect.element(option('England')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(option('Scotland')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(trigger).toHaveTextContent('Scotland');
    await expect.element(trigger).toHaveFocus();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('scotland');
  });

  test('typing jumps to a matching option', async () => {
    await userEvent.keyboard('{Enter}');
    await expect.element(option('England')).toHaveFocus();
    await userEvent.keyboard('w');
    await expect.element(option('Wales')).toHaveFocus();
  });

  test('Escape closes the list without choosing', async () => {
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(option('England')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Escape}');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
    await expect.element(trigger).toHaveFocus();
    await expect.element(trigger).toHaveTextContent('Choose a country');
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

describe('Menu', () => {
  const chosen = vi.fn();
  const items = [
    {
      items: [
        { label: 'Rename', onSelect: () => chosen('rename') },
        { label: 'Duplicate', disabled: true, onSelect: () => chosen('duplicate') },
        { label: 'Archive', onSelect: () => chosen('archive') },
      ],
    },
    { items: [{ label: 'Settings', href: '#menu-settings' }] },
  ];
  const ui = (
    <>
      <Button>Before</Button>
      <Menu trigger={<Button>Actions</Button>} items={items} />
      <Button>After</Button>
    </>
  );
  const item = (name: string) => page.getByRole('menuitem', { name });
  const menu = page.getByRole('menu', { name: 'Actions' });
  const focusTrigger = () => (button('Actions').element() as HTMLElement).focus();

  beforeEach(() => {
    chosen.mockClear();
    render(ui);
    focusTrigger();
  });

  test.each(['{Enter}', ' ', '{ArrowDown}'])('"%s" opens it on the first item', async (key) => {
    await userEvent.keyboard(key);
    await expect.element(item('Rename')).toHaveFocus();
    // A ring as well as the highlight.
    expect(getComputedStyle(item('Rename').element()).outlineStyle).toBe('solid');
  });

  test('arrows skip disabled items and go round; Home, End and letters jump', async () => {
    await userEvent.keyboard('{Enter}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(item('Archive')).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect.element(item('Settings')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    await expect.element(item('Settings')).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard('a');
    await expect.element(item('Archive')).toHaveFocus();
  });

  test.each(['{Enter}', ' '])('"%s" chooses, closes and returns to the button', async (key) => {
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard(key);
    expect(chosen.mock.calls).toEqual([['rename']]);
    await expect.element(menu).not.toBeInTheDocument();
    await expect.element(button('Actions')).toHaveFocus();
  });

  test('Escape closes it without choosing', async () => {
    await userEvent.keyboard('{Enter}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(menu).not.toBeInTheDocument();
    await expect.element(button('Actions')).toHaveFocus();
    expect(chosen).not.toHaveBeenCalled();
  });

  test.each([
    ['{Tab}', 'After'],
    ['{Shift>}{Tab}{/Shift}', 'Before'],
  ])('%s closes it and moves on to %s', async (key, name) => {
    await userEvent.keyboard('{Enter}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard(key);
    await expect.element(menu).not.toBeInTheDocument();
    // Wait, in case anything moves focus back to the button afterwards.
    await new Promise((done) => setTimeout(done, 100));
    await expect.element(button(name)).toHaveFocus();
  });

  test('Enter follows a link', async () => {
    await userEvent.keyboard('{Enter}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect.element(item('Settings')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(location.hash).toBe('#menu-settings'));
    await expect.element(menu).not.toBeInTheDocument();
    history.replaceState(null, '', location.pathname + location.search);
  });

  test('a loading button does not open it', async () => {
    render(<Menu trigger={<Button loading>Actions</Button>} items={items} />);
    focusTrigger();
    await userEvent.keyboard('{Enter}{ArrowDown}');
    expect(menu.query()).toBeNull();
  });

  test('an item opens a dialog, and focus returns to the button after it', async () => {
    function Example() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Menu
            trigger={<Button>Actions</Button>}
            items={[{ label: 'Delete', onSelect: () => setOpen(true) }]}
          />
          <Dialog
            open={open}
            onClose={() => setOpen(false)}
            title="Delete it?"
            footer={<Button autoFocus>Keep it</Button>}
          />
        </>
      );
    }
    render(<Example />);
    focusTrigger();
    await userEvent.keyboard('{Enter}');
    await expect.element(item('Delete')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(button('Keep it')).toHaveFocus();
    // Nothing may still hide the dialog from screen readers.
    expect(document.querySelector('dialog')!.closest('[aria-hidden="true"]')).toBeNull();
    await userEvent.keyboard('{Escape}');
    await expect.element(button('Actions')).toHaveFocus();
  });

  test('works inside a dialog, and Escape closes the menu before the dialog', async () => {
    render(
      <Dialog open onClose={() => chosen('closed')} title="Project">
        <Menu trigger={<Button>Actions</Button>} items={items} />
      </Dialog>,
    );
    focusTrigger();
    await userEvent.keyboard('{Enter}');
    await expect.element(item('Rename')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(menu).not.toBeInTheDocument();
    expect(chosen).not.toHaveBeenCalled();
    await expect.element(button('Actions')).toHaveFocus();
  });

  test('a mouse never brings up the keyboard focus ring', async () => {
    (document.activeElement as HTMLElement).blur();
    await userEvent.click(button('Actions'));
    await userEvent.hover(item('Archive'));
    await expect.element(item('Archive')).toHaveFocus();
    expect(getComputedStyle(item('Archive').element()).outlineStyle).toBe('none');
    // Picking up the keyboard brings it back.
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(item('Settings')).toHaveFocus();
    expect(getComputedStyle(item('Settings').element()).outlineStyle).toBe('solid');
    await userEvent.click(item('Archive'));
    await expect.element(button('Actions')).toHaveFocus();
    expect(button('Actions').element().matches(':focus-visible')).toBe(false);
    expect(chosen.mock.calls).toEqual([['archive']]);
  });

  // Radix opens on press, which on a touchscreen is also how a scroll starts.
  test('on a touchscreen, waits for the tap', async () => {
    const trigger = button('Actions').element();
    const touch = { bubbles: true, cancelable: true, pointerType: 'touch', button: 0 };
    trigger.dispatchEvent(new PointerEvent('pointerdown', touch));
    await new Promise((done) => setTimeout(done, 50));
    expect(menu.query()).toBeNull();
    (trigger as HTMLElement).click();
    await expect.element(menu).toBeInTheDocument();
  });
});

describe('Combobox', () => {
  const onValueChange = vi.fn();
  const input = page.getByRole('combobox', { name: 'Country' });
  const highlighted = () =>
    document.getElementById(input.element().getAttribute('aria-activedescendant') ?? '')
      ?.textContent;

  beforeEach(async () => {
    onValueChange.mockClear();
    render(
      <>
        <Combobox
          label="Country"
          onValueChange={onValueChange}
          defaultValue="france"
          options={[
            { value: 'finland', label: 'Finland' },
            { value: 'france', label: 'France' },
            { value: 'germany', label: 'Germany', disabled: true },
            { value: 'ghana', label: 'Ghana' },
          ]}
        />
        <Button>Next</Button>
      </>,
    );
    await userEvent.keyboard('{Tab}');
    await expect.element(input).toHaveFocus();
  });

  test('arrow keys open the list, skip disabled options and go round', async () => {
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(highlighted).toBe('France');
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(highlighted).toBe('Ghana');
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(highlighted).toBe('Finland');
    await userEvent.keyboard('{ArrowUp}');
    await expect.poll(highlighted).toBe('Ghana');
    await expect.element(input).toHaveFocus();
  });

  test('typing replaces the choice, and Enter chooses the first match', async () => {
    await userEvent.keyboard('gha{Enter}');
    await expect.element(input).toHaveValue('Ghana');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('ghana');
  });

  test('Escape closes the list and goes back to the last choice', async () => {
    await userEvent.keyboard('gha');
    await expect.element(page.getByRole('listbox')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
    await expect.element(input).toHaveValue('France');
    await expect.element(input).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  test('Tab leaves, keeping a full name and dropping anything else', async () => {
    await userEvent.keyboard('gh{Tab}');
    await expect.element(page.getByRole('button', { name: 'Next' })).toHaveFocus();
    await expect.element(input).toHaveValue('France');
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}finland{Tab}');
    await expect.element(input).toHaveValue('Finland');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('finland');
  });

  test('clearing the field clears the choice', async () => {
    await userEvent.keyboard('{Backspace}{Tab}');
    await expect.element(input).toHaveValue('');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('');
  });
});

describe('Tabs', () => {
  const tab = (name: string) => page.getByRole('tab', { name });

  test('one Tab stop; arrows, Home and End move; Tab goes into the panel', async () => {
    render(
      <Tabs
        label="Sections"
        items={['One', 'Two', 'Three'].map((label) => ({
          value: label,
          label,
          content: <p>Panel {label}</p>,
        }))}
      />,
    );
    await userEvent.keyboard('{Tab}');
    await expect.element(tab('One')).toHaveFocus();
    for (const [key, name] of [
      ['ArrowRight', 'Two'],
      ['ArrowLeft', 'One'],
      ['End', 'Three'],
      ['Home', 'One'],
    ]) {
      await userEvent.keyboard(`{${key}}`);
      await expect.element(tab(name)).toHaveFocus();
      await expect.element(tab(name)).toHaveAttribute('aria-selected', 'true');
    }
    await userEvent.keyboard('{Tab}');
    await expect.element(page.getByRole('tabpanel', { name: 'One' })).toHaveFocus();
  });

  test('arrows skip a disabled tab and go round from the last to the first', async () => {
    render(
      <Tabs
        label="Sections"
        items={['One', 'Two', 'Three'].map((label) => ({
          value: label,
          label,
          disabled: label === 'Two',
          content: <p>Panel {label}</p>,
        }))}
      />,
    );
    await userEvent.keyboard('{Tab}{ArrowRight}');
    await expect.element(tab('Three')).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect.element(tab('One')).toHaveFocus();
  });

  test('activationMode="manual": arrows only move focus, Enter or Space shows the panel', async () => {
    render(
      <Tabs
        label="Sections"
        activationMode="manual"
        items={['One', 'Two', 'Three'].map((label) => ({
          value: label,
          label,
          content: <p>Panel {label}</p>,
        }))}
      />,
    );
    await userEvent.keyboard('{Tab}{ArrowRight}');
    await expect.element(tab('Two')).toHaveFocus();
    await expect.element(tab('One')).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Enter}');
    await expect.element(tab('Two')).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await expect.element(tab('Three')).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect.element(tab('Three')).toHaveAttribute('aria-selected', 'true');
  });

  test('a tab reached by keyboard scrolls into view', async () => {
    render(
      <div style={{ width: '12rem' }}>
        <Tabs
          label="Sections"
          items={['Overview', 'Activity', 'Members', 'Billing'].map((label) => ({
            value: label,
            label,
            content: <p>Panel {label}</p>,
          }))}
        />
      </div>,
    );
    await userEvent.keyboard('{Tab}{End}');
    const list = page.getByRole('tablist').element();
    await expect
      .poll(
        () =>
          tab('Billing').element().getBoundingClientRect().right -
          list.getBoundingClientRect().right,
      )
      .toBeLessThanOrEqual(1);
  });
});

describe('Alert', () => {
  function News() {
    const [dismissed, setDismissed] = useState(false);
    return (
      <>
        {!dismissed && (
          <Alert
            action={
              <Button variant="secondary" size="sm">
                Try it
              </Button>
            }
            onDismiss={() => {
              setDismissed(true);
              document.getElementById('next')?.focus();
            }}
          >
            New: exports
          </Alert>
        )}
        <h2 id="next" tabIndex={-1}>
          Reports
        </h2>
      </>
    );
  }

  test.each(['Enter', ' '])(
    'Tab reaches the action, then Dismiss, and "%s" dismisses',
    async (key) => {
      render(<News />);
      const message = page.getByText(/New: exports/);
      await expect.element(message).toBeVisible();
      await userEvent.keyboard('{Tab}');
      await expect.element(button('Try it')).toHaveFocus();
      await userEvent.keyboard('{Tab}');
      await expect.element(button('Dismiss')).toHaveFocus();
      await userEvent.keyboard(key === ' ' ? ' ' : `{${key}}`);
      await expect.element(message).not.toBeInTheDocument();
      await expect.element(page.getByRole('heading', { name: 'Reports' })).toHaveFocus();
    },
  );

  test('comes back if it is not removed, and dismisses once however often it is pressed', async () => {
    const onDismiss = vi.fn();
    render(<Alert onDismiss={onDismiss}>Still true</Alert>);
    await userEvent.keyboard('{Tab}{Enter}{Enter}');
    await vi.waitFor(() => expect(onDismiss).toHaveBeenCalledOnce());
    await expect.element(page.getByText(/Still true/)).toBeVisible();
    expect(container.querySelector('[data-closing]')).toBeNull();
  });

  test('takes focus through its ref, and Tab carries on to the link inside', async () => {
    const summary = createRef<HTMLDivElement>();
    render(
      <Alert ref={summary} tabIndex={-1} variant="danger" title="There is a problem">
        <a href="#name">Enter your full name</a>
      </Alert>,
    );
    summary.current?.focus();
    expect(container.querySelector('.pl-alert')).toBe(document.activeElement);
    await userEvent.keyboard('{Tab}');
    await expect.element(page.getByRole('link', { name: 'Enter your full name' })).toHaveFocus();
  });

  test('can still be dismissed when it has a ref', async () => {
    const onDismiss = vi.fn();
    render(
      <Alert ref={createRef<HTMLDivElement>()} onDismiss={onDismiss}>
        New: exports
      </Alert>,
    );
    await userEvent.keyboard('{Tab}{Enter}');
    await vi.waitFor(() => expect(onDismiss).toHaveBeenCalledOnce());
  });
});

test('Card: Tab reaches the link, then its action, and Enter uses whichever has focus', async () => {
  const onSave = vi.fn();
  render(
    <Card
      title="Monthly revenue"
      href="#card-followed"
      footer={
        <Button size="sm" aria-label="Save Monthly revenue" onClick={onSave}>
          Save
        </Button>
      }
    >
      <p>Income by product.</p>
    </Card>,
  );
  await userEvent.keyboard('{Tab}');
  await expect.element(page.getByRole('link', { name: 'Monthly revenue' })).toHaveFocus();
  await userEvent.keyboard('{Tab}');
  await expect.element(button('Save Monthly revenue')).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onSave).toHaveBeenCalledOnce();
  expect(location.hash).not.toBe('#card-followed');
  await userEvent.keyboard('{Shift>}{Tab}{/Shift}{Enter}');
  await vi.waitFor(() => expect(location.hash).toBe('#card-followed'));
  history.replaceState(null, '', location.pathname + location.search);
});

test('Link: Tab reaches it, Enter follows it and Space does not', async () => {
  render(<Link href="#link-followed">Refund policy</Link>);
  await userEvent.keyboard('{Tab}');
  await expect.element(page.getByRole('link', { name: 'Refund policy' })).toHaveFocus();
  await userEvent.keyboard(' ');
  expect(location.hash).not.toBe('#link-followed');
  await userEvent.keyboard('{Enter}');
  await vi.waitFor(() => expect(location.hash).toBe('#link-followed'));
  history.replaceState(null, '', location.pathname + location.search);
});

test('RadioGroup: one Tab stop, and arrow keys choose', async () => {
  const onValueChange = vi.fn();
  render(
    <>
      <RadioGroup
        legend="Contact"
        name="contact"
        defaultValue="email"
        onValueChange={onValueChange}
        options={[
          { value: 'email', label: 'Email' },
          { value: 'phone', label: 'Phone' },
        ]}
      />
      <Button>After</Button>
    </>,
  );
  await userEvent.keyboard('{Tab}');
  await expect.element(page.getByRole('radio', { name: 'Email' })).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  await expect.element(page.getByRole('radio', { name: 'Phone' })).toBeChecked();
  expect(onValueChange).toHaveBeenLastCalledWith('phone');
  await userEvent.keyboard('{Tab}');
  await expect.element(button('After')).toHaveFocus();
});

test('RadioGroup: Space chooses the radio with focus, and arrow keys skip a disabled one', async () => {
  const onValueChange = vi.fn();
  const first = { current: null as HTMLInputElement | null };
  render(
    <RadioGroup
      legend="Contact"
      name="contact"
      ref={first}
      onValueChange={onValueChange}
      options={[
        { value: 'post', label: 'Post', disabled: true },
        { value: 'email', label: 'Email' },
        { value: 'text', label: 'Text', disabled: true },
        { value: 'phone', label: 'Phone' },
      ]}
    />,
  );
  const email = page.getByRole('radio', { name: 'Email' });
  await userEvent.keyboard('{Tab}');
  await expect.element(email).toHaveFocus();
  // The ref skips a disabled radio, which can't take focus.
  expect(document.activeElement).toBe(first.current);
  // Nothing is chosen until they choose.
  await expect.element(email).not.toBeChecked();
  await userEvent.keyboard(' ');
  expect(onValueChange).toHaveBeenLastCalledWith('email');
  await userEvent.keyboard('{ArrowRight}');
  expect(onValueChange).toHaveBeenLastCalledWith('phone');
  await userEvent.keyboard('{ArrowUp}');
  expect(onValueChange).toHaveBeenLastCalledWith('email');
});

test.each([
  ['Checkbox', 'checkbox', <Checkbox key="c" label="Updates" />],
  ['Switch', 'switch', <Switch key="s" label="Updates" />],
] as const)('%s: Space turns it on and off', async (_name, role, ui) => {
  render(ui);
  const control = page.getByRole(role, { name: 'Updates' });
  await userEvent.keyboard('{Tab}');
  await expect.element(control).toHaveFocus();
  await userEvent.keyboard(' ');
  await expect.element(control).toBeChecked();
  await userEvent.keyboard(' ');
  await expect.element(control).not.toBeChecked();
});

test('Switch: Enter leaves it alone, and a disabled one is skipped', async () => {
  const control = { current: null as HTMLInputElement | null };
  render(
    <>
      <Switch label="Locked" disabled />
      <Switch label="Updates" ref={control} />
    </>,
  );
  await userEvent.keyboard('{Tab}');
  await expect.element(page.getByRole('switch', { name: 'Updates' })).toHaveFocus();
  expect(document.activeElement).toBe(control.current);
  await userEvent.keyboard('{Enter}');
  await expect.element(page.getByRole('switch', { name: 'Updates' })).not.toBeChecked();
});

test('CheckboxGroup: every checkbox is a Tab stop, and Space ticks the one with focus', async () => {
  const onValueChange = vi.fn();
  const first = { current: null as HTMLInputElement | null };
  render(
    <CheckboxGroup
      legend="Contact"
      name="contact"
      ref={first}
      onValueChange={onValueChange}
      options={[
        { value: 'post', label: 'Post', disabled: true },
        { value: 'email', label: 'Email' },
        { value: 'phone', label: 'Phone' },
      ]}
    />,
  );
  await userEvent.keyboard('{Tab}');
  await expect.element(page.getByRole('checkbox', { name: 'Email' })).toHaveFocus();
  // The ref skips a disabled checkbox, which can't take focus.
  expect(document.activeElement).toBe(first.current);
  await userEvent.keyboard('{Tab}');
  await expect.element(page.getByRole('checkbox', { name: 'Phone' })).toHaveFocus();
  await userEvent.keyboard(' ');
  expect(onValueChange).toHaveBeenLastCalledWith(['phone']);
});

test('Checkbox: still shows a dash after Space, if only some are ticked', async () => {
  // Such as "select all" when one of the items can't be changed.
  render(<Checkbox label="All" checked={false} indeterminate onChange={() => {}} />);
  await userEvent.keyboard('{Tab} ');
  await expect.element(page.getByRole('checkbox', { name: 'All' })).toBePartiallyChecked();
});

test('Button: Enter and Space press it', async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);
  await userEvent.keyboard('{Tab}{Enter}');
  expect(onClick).toHaveBeenCalledTimes(1);
  await userEvent.keyboard(' ');
  expect(onClick).toHaveBeenCalledTimes(2);
});

test('Button: while loading it keeps focus, and neither it nor Enter in a field submits', async () => {
  const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
  const onClick = vi.fn();
  const ui = (loading: boolean) => (
    <form onSubmit={onSubmit}>
      <TextInput label="Email" />
      <Button type="submit" loading={loading} onClick={onClick}>
        Send
      </Button>
    </form>
  );
  render(ui(false));
  await userEvent.keyboard('{Tab}{Tab}{Enter}');
  expect(onSubmit).toHaveBeenCalledTimes(1);

  render(ui(true));
  await expect.element(button('Send')).toHaveFocus();
  await userEvent.keyboard('{Enter} ');
  await userEvent.keyboard('{Shift>}{Tab}{/Shift}{Enter}');
  await expect.element(page.getByRole('textbox', { name: 'Email' })).toHaveFocus();
  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onClick).toHaveBeenCalledTimes(1);

  render(ui(false));
  await userEvent.keyboard('{Enter}');
  expect(onSubmit).toHaveBeenCalledTimes(2);
});

describe('Header', () => {
  const links = [
    { label: 'Projects', href: '#projects', current: 'page' as const },
    { label: 'Usage', href: '#usage' },
  ];
  const link = (name: string) => page.getByRole('link', { name, exact: true });
  const show = (width: string) =>
    render(
      <div style={{ width }}>
        <Header
          logo="Acme"
          homeLabel="Acme, home"
          skipTo="#main"
          collapseBelow="sm"
          links={links}
        />
        <main id="main">
          <Button>After</Button>
        </main>
        <Footer links={[{ label: 'Privacy', href: '#privacy' }]} />
      </div>,
    );

  test('skips to the content, then moves through the links in order', async () => {
    show('60rem');
    await userEvent.tab();
    await expect.element(link('Skip to content')).toHaveFocus();
    for (const name of ['Acme, home', 'Projects', 'Usage']) {
      await userEvent.tab();
      await expect.element(link(name)).toHaveFocus();
    }
    await userEvent.tab();
    await expect.element(button('After')).toHaveFocus();
    await userEvent.tab();
    await expect.element(link('Privacy')).toHaveFocus();
  });

  test('Enter on "Skip to content" goes past the links', async () => {
    show('60rem');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect.element(button('After')).toHaveFocus();
  });

  test('when narrow, Enter opens the menu, Tab reaches its links and Escape closes it', async () => {
    show('20rem');
    await expect.element(link('Projects')).not.toBeInTheDocument();
    (button('Menu').element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect.element(link('Projects')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(link('Projects')).not.toBeInTheDocument();
    await expect.element(button('Menu')).toHaveFocus();
  });

  test('when narrow, following a link closes the menu', async () => {
    show('20rem');
    (button('Menu').element() as HTMLElement).focus();
    await userEvent.keyboard(' ');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect.element(link('Projects')).not.toBeInTheDocument();
    history.replaceState(null, '', location.pathname + location.search);
  });

  test('when narrow, tabbing past the last link closes the menu', async () => {
    show('20rem');
    (button('Menu').element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    for (const name of ['Projects', 'Usage']) {
      await userEvent.tab();
      await expect.element(link(name)).toHaveFocus();
    }
    await userEvent.tab();
    await expect.element(button('After')).toHaveFocus();
    await expect.element(link('Projects')).not.toBeInTheDocument();
  });

  test('when narrow, the menu never covers the header as it closes', async () => {
    show('20rem');
    const header = container.querySelector('.pl-header')!;
    const panel = container.querySelector<HTMLElement>('.pl-main-nav__panel')!;
    (button('Menu').element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect.element(link('Projects')).toBeVisible();
    await Promise.all(panel.getAnimations({ subtree: true }).map(({ finished }) => finished));

    panel.hidePopover();
    const gaps: number[] = [];
    while (panel.checkVisibility()) {
      gaps.push(panel.getBoundingClientRect().top - header.getBoundingClientRect().bottom);
      await new Promise(requestAnimationFrame);
    }
    expect(gaps.length).toBeGreaterThan(0);
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(-1);
  });
});

describe('Showcase', () => {
  test('Tab reaches each example, then the link under it', async () => {
    render(
      <Showcase
        items={[
          { title: 'Button', href: '#b', example: <Button>Publish</Button>, text: 'Acts.' },
          { title: 'Input', href: '#i', example: <TextInput label="Name" />, text: 'Types.' },
        ]}
      />,
    );
    const inOrder = [
      page.getByRole('button', { name: 'Publish' }),
      page.getByRole('link', { name: 'Button' }),
      page.getByRole('textbox', { name: 'Name' }),
      page.getByRole('link', { name: 'Input' }),
    ];
    for (const element of inOrder) {
      await userEvent.tab();
      await expect.element(element).toHaveFocus();
    }
  });
});

describe('StatGroup', () => {
  test('Tab moves through the linked figures in order, and Enter follows one', async () => {
    render(
      <StatGroup>
        <Stat figure={52} label="logged decisions" href="#decisions" />
        <Stat figure={34} label="of 40 seats used" />
        <Stat figure={28} label="components" href="#components" />
      </StatGroup>,
    );
    await userEvent.tab();
    await expect.element(page.getByRole('link', { name: '52 logged decisions' })).toHaveFocus();
    await userEvent.tab();
    await expect.element(page.getByRole('link', { name: '28 components' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(location.hash).toBe('#components');
    history.replaceState(null, '', location.pathname + location.search);
  });
});

describe('Accordion', () => {
  const rows = () => [...container.querySelectorAll('details')];
  const open = () => rows().map((row) => row.open);
  const summary = (i: number) => rows()[i].querySelector('summary')!;
  const accordion = (
    <Accordion openAllButton>
      <AccordionItem title="First">
        <a href="#first">Inside the first</a>
      </AccordionItem>
      <AccordionItem title="Second">
        <a href="#second">Inside the second</a>
      </AccordionItem>
    </Accordion>
  );

  test('Enter and Space open and close a row, and focus stays on it', async () => {
    render(accordion);
    await userEvent.tab();
    await expect.element(button('Open all')).toHaveFocus();
    await userEvent.tab();
    for (const key of ['{Enter}', ' ']) {
      await userEvent.keyboard(key);
      expect(open()).toEqual([true, false]);
      expect(document.activeElement).toBe(summary(0));
      await userEvent.keyboard(key);
      expect(open()).toEqual([false, false]);
    }
  });

  // Two frames after it opens, long before it has finished sliding.
  const frames = () =>
    new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));

  test('Tab skips what is in a closed row, and goes through an open one', async () => {
    render(accordion);
    summary(0).focus();
    await userEvent.tab();
    expect(document.activeElement).toBe(summary(1));
    await userEvent.keyboard('{Enter}');
    await frames();
    await userEvent.tab();
    await expect.element(page.getByRole('link', { name: 'Inside the second' })).toHaveFocus();
  });

  test('arrow keys leave focus where it is, so they can scroll the page', async () => {
    render(accordion);
    summary(0).focus();
    await userEvent.keyboard('{ArrowDown}{End}');
    expect(document.activeElement).toBe(summary(0));
  });

  test('Enter on Open all opens every row, then closes them', async () => {
    render(accordion);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(open()).toEqual([true, true]);
    await expect.element(button('Close all')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(open()).toEqual([false, false]);
  });

  test('a link to something in a closed row opens it', async () => {
    render(
      <>
        <a href="#returns">Returns</a>
        <Accordion>
          <AccordionItem title="Returning something">
            <p id="returns">Within 30 days.</p>
          </AccordionItem>
        </Accordion>
      </>,
    );
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect.poll(open).toEqual([true]);
    history.replaceState(null, '', location.pathname + location.search);
  });
});

describe('AiLabel', () => {
  const panel = () => container.querySelector('.pl-ai-label__panel')!;
  const isOpen = () => panel().matches(':popover-open');
  const answer = (
    <>
      <AiLabel label="AI: about this answer">
        <p>
          AI wrote this. <a href="#ai">How we use AI</a>
        </p>
      </AiLabel>
      <button type="button">Next</button>
    </>
  );

  test('Enter and Space open and close it, and focus stays on the button', async () => {
    render(answer);
    await userEvent.tab();
    for (const key of ['{Enter}', ' ']) {
      await userEvent.keyboard(key);
      expect(isOpen()).toBe(true);
      await expect.element(button('AI: about this answer')).toHaveFocus();
      await userEvent.keyboard(key);
      expect(isOpen()).toBe(false);
    }
  });

  test('Escape closes it, and focus returns from a link inside', async () => {
    render(answer);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect.element(page.getByRole('link', { name: 'How we use AI' })).toHaveFocus();
    expect(isOpen()).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen()).toBe(false);
    await expect.element(button('AI: about this answer')).toHaveFocus();
  });

  test('Tab goes through the links, then on to the page, which closes it', async () => {
    render(answer);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await userEvent.tab();
    await expect.element(button('Next')).toHaveFocus();
    expect(isOpen()).toBe(false);
  });

  test('on a phone, the explanation keeps off the edges of the screen', async () => {
    const { innerWidth, innerHeight } = window;
    await page.viewport(375, 600);
    try {
      render(<div style={{ paddingInlineStart: 57 }}>{answer}</div>);
      const text = panel().querySelector('p')!;
      text.append(
        ' It worked from the last 30 days of support messages, and no one has checked it.',
      );
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      const { left, right } = panel().getBoundingClientRect();
      expect(left).toBeGreaterThanOrEqual(8);
      expect(right).toBeLessThanOrEqual(375 - 8);
    } finally {
      await page.viewport(innerWidth, innerHeight);
    }
  });
});

describe('PromptField', () => {
  const onSend = vi.fn();
  const onStop = vi.fn();
  function Ask() {
    const [value, setValue] = useState('');
    const [working, setWorking] = useState(false);
    return (
      <PromptField
        label="Your question"
        value={value}
        onValueChange={setValue}
        working={working}
        onSend={(question) => {
          onSend(question);
          setWorking(true);
        }}
        onStop={() => {
          onStop();
          setWorking(false);
        }}
      />
    );
  }
  const input = () => container.querySelector('textarea')!;

  beforeEach(() => {
    onSend.mockClear();
    onStop.mockClear();
    render(<Ask />);
  });

  test('Enter sends, and Shift and Enter starts a new line', async () => {
    await userEvent.tab();
    await userEvent.keyboard('One{Shift>}{Enter}{/Shift}two');
    expect(input().value).toBe('One\ntwo');
    expect(onSend).not.toHaveBeenCalled();
    await userEvent.keyboard('{Enter}');
    expect(onSend).toHaveBeenCalledExactlyOnceWith('One\ntwo');
    expect(input().value).toBe('One\ntwo');
  });

  test('Enter does not send while a word is being chosen in Japanese or Chinese', async () => {
    const enter = (init: KeyboardEventInit) =>
      input().dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...init }),
      );
    enter({ isComposing: true });
    enter({ keyCode: 229 } as KeyboardEventInit);
    expect(onSend).not.toHaveBeenCalled();
    enter({ keyCode: 13 } as KeyboardEventInit);
    expect(onSend).toHaveBeenCalledOnce();
  });

  test('Tab reaches the button, and focus stays on it as it becomes Stop and back', async () => {
    await userEvent.tab();
    await userEvent.tab();
    await expect.element(button('Send question')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(button('Stop writing')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(onStop).toHaveBeenCalledOnce();
    await expect.element(button('Send question')).toHaveFocus();
  });

  test('typing carries on while AI is working, and Enter waits', async () => {
    await userEvent.tab();
    await userEvent.keyboard('One{Enter} two{Enter}');
    expect(onSend).toHaveBeenCalledOnce();
    expect(input().value).toBe('One two');
  });

  test('a long question stops growing at six lines', async () => {
    await userEvent.tab();
    const one = input().offsetHeight;
    await userEvent.keyboard('{Shift>}{Enter}{Enter}{/Shift}');
    expect(input().offsetHeight).toBeGreaterThan(one);
    await userEvent.keyboard('{Shift>}{Enter}{Enter}{Enter}{/Shift}');
    const six = input().offsetHeight;
    await userEvent.keyboard('{Shift>}{Enter}{Enter}{/Shift}');
    expect(input().offsetHeight).toBe(six);
  });
});

describe('Table', () => {
  const box = () => container.querySelector<HTMLElement>('.pl-table')!;
  const table = (width: string) => (
    <div style={{ width }}>
      <Table caption="Unpaid invoices">
        <thead>
          <tr>
            <TableHeader>Invoice</TableHeader>
            <TableHeader>Customer</TableHeader>
            <TableHeader>Actions</TableHeader>
          </tr>
        </thead>
        <tbody>
          {['INV-2043', 'INV-2042'].map((id) => (
            <tr key={id}>
              <TableHeader scope="row">
                <Link href={`#${id}`}>{id}</Link>
              </TableHeader>
              <TableCell>Okafor and Daughters</TableCell>
              <TableCell>
                <Button size="sm" variant="tertiary">
                  Cancel {id}
                </Button>
              </TableCell>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  test('Tab moves to a table that scrolls, and the arrow keys scroll it', async () => {
    render(table('200px'));
    await userEvent.tab();
    expect(document.activeElement).toBe(box());
    expect(getComputedStyle(box()).outlineStyle).toBe('solid');
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(box().scrollLeft).toBeGreaterThan(0));
    await userEvent.keyboard('{ArrowLeft}');
    await vi.waitFor(() => expect(box().scrollLeft).toBe(0));
  });

  test('Tab skips a table that fits, and moves through its links and buttons in order', async () => {
    render(table('900px'));
    await vi.waitFor(() => expect(box().hasAttribute('tabindex')).toBe(false));
    const stops: (string | null)[] = [];
    for (let i = 0; i < 4; i++) {
      await userEvent.tab();
      stops.push(document.activeElement!.textContent);
    }
    expect(stops).toEqual(['INV-2043', 'Cancel INV-2043', 'INV-2042', 'Cancel INV-2042']);
  });

  test('something focused in a cell is scrolled clear of the fade', async () => {
    render(table('240px'));
    for (let i = 0; i < 3; i++) await userEvent.tab();
    await vi.waitFor(() => {
      const target = document.activeElement!.getBoundingClientRect();
      const edges = box().getBoundingClientRect();
      expect(target.right).toBeLessThanOrEqual(edges.right);
      expect(target.left).toBeGreaterThanOrEqual(edges.left);
    });
  });
});
