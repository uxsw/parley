// The search page's stages, from asking to the end of the answer. The server is a stand-in: each test
// sends the events itself, one at a time, so nothing here asks a real AI or costs money.

import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import '../../src/styles/parley.scss';
import '../../site/search.css';
import { SearchPage } from '../../site/SearchPage';

const SOURCES = {
  type: 'sources',
  sources: [{ n: 1, name: 'Dialog', heading: 'Content', excerpt: 'The title asks the question.' }],
};
const KEY = 'parley-ask-password';

let root: Root;
let container: HTMLElement;
let server: {
  send: (...events: object[]) => void;
  close: () => void;
  signal: AbortSignal;
  body: { question: string; password?: string };
};

beforeEach(() => {
  localStorage.setItem(KEY, 'a test password');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(window, 'fetch').mockImplementation(async (_, init) => {
    let stream!: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({
      start: (controller) => void (stream = controller),
    });
    const signal = init!.signal!;
    signal.addEventListener('abort', () => stream.error(signal.reason));
    server = {
      send: (...events) => {
        for (const event of events)
          stream.enqueue(new TextEncoder().encode(`${JSON.stringify(event)}\n`));
      },
      close: () => stream.close(),
      signal,
      body: JSON.parse(init!.body as string),
    };
    return new Response(body);
  });
  container = document.body.appendChild(document.createElement('div'));
  root = createRoot(container);
  root.render(<SearchPage />);
});

afterEach(() => {
  root.unmount();
  container.remove();
  localStorage.removeItem(KEY);
  vi.restoreAllMocks();
});

const field = () => page.getByRole('textbox', { name: 'Your question' });
const status = () => page.getByRole('status');
const send = () => page.getByRole('button', { name: 'Send question' });
const stop = () => page.getByRole('button', { name: 'Stop writing' });
const answer = () => container.querySelector('.pl-ai-answer');

async function ask() {
  await userEvent.type(field(), 'How do I confirm a delete?{Enter}');
  await expect.element(page.getByRole('heading', { level: 2 })).toBeVisible();
}

test('says AI is writing from the start, then labels the answer', async () => {
  await ask();
  expect(server.body.question).toBe('How do I confirm a delete?');
  await expect.element(status()).toHaveTextContent('AI is writing an answer…');
  await expect.element(stop()).toBeVisible();
  server.send(SOURCES, { type: 'answering' }, { type: 'text', text: 'Use a `Dialog` [1].' });
  await expect
    .element(page.getByText(/^Written by AI from Parley’s documentation\./))
    .toBeVisible();
  await expect
    .element(page.getByRole('link', { name: 'Source 1: Dialog, Content' }))
    .toHaveAttribute('href', '#source-1');
  server.send({ type: 'done' });
  server.close();
  await expect.element(status()).toHaveTextContent('Answer ready.');
  await expect.element(send()).toBeVisible();
  expect(container.textContent).not.toContain('Claude');
});

test('Stop ends the request, keeps what was written and stays focused', async () => {
  await ask();
  server.send(SOURCES, { type: 'answering' }, { type: 'text', text: 'Use a danger' });
  await expect.element(page.getByText('Use a danger')).toBeVisible();
  await userEvent.click(stop());
  expect(server.signal.aborted).toBe(true);
  await expect.element(page.getByText('You stopped this answer.')).toBeVisible();
  await expect.element(page.getByText('Use a danger')).toBeVisible();
  await expect.element(status()).toHaveTextContent('Stopped.');
  await expect.element(send()).toHaveFocus();
});

test.each([
  ['an error', () => server.send({ type: 'unavailable', reason: 'error' })],
  ['a lost connection', () => {}],
])('keeps an answer broken off by %s, and says so', async (_, breakOff) => {
  await ask();
  server.send(SOURCES, { type: 'answering' }, { type: 'text', text: 'Use a danger' });
  await expect.element(page.getByText('Use a danger')).toBeVisible();
  breakOff();
  server.close();
  await expect
    .element(page.getByText('Something went wrong, so this answer isn’t finished.'))
    .toBeVisible();
  await expect.element(page.getByText('Use a danger')).toBeVisible();
  await expect.element(send()).toBeVisible();
});

test('shows an alert and the sections when it fails before the first word', async () => {
  await ask();
  server.send(SOURCES, { type: 'answering' }, { type: 'unavailable', reason: 'error' });
  server.close();
  await expect
    .element(status())
    .toHaveTextContent(
      'Something went wrong writing an answer, so here are the sections that match best.',
    );
  await expect.element(page.getByText('The title asks the question.')).toBeVisible();
  expect(answer()).toBeNull();
});

test('drops what was written when AI declines', async () => {
  await ask();
  server.send(SOURCES, { type: 'answering' }, { type: 'text', text: 'Use a danger' });
  await expect.element(page.getByText('Use a danger')).toBeVisible();
  server.send({ type: 'unavailable', reason: 'declined' });
  server.close();
  await expect
    .element(status())
    .toHaveTextContent('AI couldn’t answer that, so here are the sections that match best.');
  expect(answer()).toBeNull();
});

test('never says AI is writing to someone without the password, until they enter it', async () => {
  localStorage.removeItem(KEY);
  root.render(<SearchPage key="no password" />);
  await ask();
  await expect.element(status()).toHaveTextContent('Searching Parley’s documentation…');
  expect(answer()).toBeNull();
  server.send(SOURCES, { type: 'unavailable', reason: 'password-needed' });
  server.close();
  await userEvent.type(page.getByLabelText('Password'), 'a test password{Enter}');
  await vi.waitFor(() => expect(server.body.password).toBe('a test password'));
  server.send(SOURCES, { type: 'answering' });
  await expect.element(status()).toHaveTextContent('AI is writing an answer…');
  await expect.element(page.getByRole('heading', { level: 2 })).toHaveFocus();
  await expect.element(stop()).toBeVisible();
  expect(answer()).not.toBeNull();
});

test('a suggestion asks its question and moves focus to it', async () => {
  await userEvent.click(page.getByRole('button', { name: 'Which token is for secondary text?' }));
  await expect
    .element(page.getByRole('heading', { name: 'Which token is for secondary text?' }))
    .toHaveFocus();
  await expect.element(field()).toHaveValue('Which token is for secondary text?');
});

test('explains an empty or long question, and moves focus to the field', async () => {
  await userEvent.click(send());
  await expect.element(page.getByText(/Enter a question\./)).toBeVisible();
  await expect.element(field()).toHaveFocus();
  await userEvent.fill(field(), 'a'.repeat(201));
  await userEvent.keyboard('{Enter}');
  await expect.element(page.getByText(/is 201 characters long/)).toBeVisible();
  expect(window.fetch).not.toHaveBeenCalled();
});
