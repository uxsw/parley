import { createServer } from 'node:http';
import { describe, expect, it, vi } from 'vitest';
import { createAskHandler as createHandler, createLimiter, excerpt, MODEL } from '../../mcp/ask.js';
import { respond, ROUTES } from '../../mcp/node.js';

// The search page's answers, with a stand-in for Claude so the tests cost nothing.

const fakeClient = (texts, { stopReason = 'end_turn', fail = false } = {}) => {
  const calls = [];
  return {
    calls,
    beta: {
      messages: {
        stream(params) {
          calls.push(params);
          if (fail) throw new Error('Claude is unavailable');
          return {
            async *[Symbol.asyncIterator]() {
              for (const text of texts)
                yield { type: 'content_block_delta', delta: { type: 'text_delta', text } };
            },
            finalMessage: async () => ({ stop_reason: stopReason }),
          };
        },
      },
    },
  };
};

const PASSWORD = 'correct horse battery staple';
const createAskHandler = (options) => createHandler({ password: PASSWORD, ...options });

const ask = async (handler, question, headers = {}, password = PASSWORD) => {
  const response = await handler(
    new Request('http://localhost/api/ask', {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...headers },
      body: JSON.stringify({ question, password }),
    }),
  );
  if (!response.headers.get('content-type').includes('ndjson'))
    return { status: response.status, ...(await response.json()) };
  const events = (await response.text()).trim().split('\n').map(JSON.parse);
  return { status: response.status, events };
};

describe('asking a question', () => {
  it('sends the sources first, then the answer as Claude writes it', async () => {
    const client = fakeClient(['Use a ', 'danger button [1].']);
    const { events } = await ask(createAskHandler({ client }), 'How do I confirm a delete?');
    expect(events[0].type).toBe('sources');
    expect(events[0].sources[0]).toMatchObject({
      n: 1,
      name: 'Button',
      heading: 'Destructive actions',
    });
    expect(events[0].sources[0].url).toContain('components-button--docs');
    expect(events.slice(1)).toEqual([
      { type: 'answering' },
      { type: 'text', text: 'Use a ' },
      { type: 'text', text: 'danger button [1].' },
      { type: 'done' },
    ]);
  });

  it('gives Claude the numbered sections and asks for citations', async () => {
    const client = fakeClient(['…']);
    await ask(createAskHandler({ client }), 'How do I confirm a delete?');
    const [params] = client.calls;
    expect(params.model).toBe(MODEL);
    expect(params.fallbacks).toBe('default');
    expect(params.system).toContain('[2]');
    expect(params.messages[0].content).toContain(
      '<section number="1" title="Button: Destructive actions">',
    );
    expect(params.messages[0].content).toMatch(/Question: How do I confirm a delete\?$/);
  });

  it('shows sources only when written answers are off', async () => {
    const { events } = await ask(createAskHandler({ client: null }), 'modal');
    expect(events.map((e) => e.type)).toEqual(['sources', 'unavailable']);
    expect(events[1].reason).toBe('not-set-up');
  });

  it('still asks Claude when no section matches, since the component list may answer', async () => {
    const client = fakeClient(['Parley has no xylophone.']);
    const { events } = await ask(createAskHandler({ client }), 'xylophone');
    expect(events[0]).toEqual({ type: 'sources', sources: [] });
    expect(events.at(-1)).toEqual({ type: 'done' });
    expect(client.calls[0].messages[0].content).toContain('No sections of the documentation match');
  });

  // Asked through MCP, this got a full answer; the first search page said it couldn't tell.
  it('can say Parley has no carousel, suggest alternatives and how to add one', async () => {
    const client = fakeClient(['…']);
    await ask(
      createAskHandler({ client }),
      "Does Parley have a carousel component? If it doesn't, what should I do to create one?",
    );
    const [{ system, messages }] = client.calls;
    // Every component, so Claude can say for sure that there's no carousel and suggest others.
    for (const name of ['Card', 'Stack', 'Tabs']) expect(system).toContain(`- ${name}: `);
    expect(system).toContain('Nothing else exists');
    expect(system).toContain('In general,');
    // How new things get into Parley.
    expect(messages[0].content).toContain('title="Design proposals: ');
  });

  it('falls back to sources when Claude declines or fails', async () => {
    const declined = await ask(
      createAskHandler({ client: fakeClient([], { stopReason: 'refusal' }) }),
      'modal',
    );
    expect(declined.events.at(-1)).toEqual({ type: 'unavailable', reason: 'declined' });
    const failed = await ask(
      createAskHandler({ client: fakeClient([], { fail: true }), log: () => {} }),
      'modal',
    );
    expect(failed.events.at(-1)).toEqual({ type: 'unavailable', reason: 'error' });
  });

  it('turns away empty, long and malformed questions', async () => {
    const handler = createAskHandler({ client: fakeClient(['…']) });
    expect((await ask(handler, '  ')).status).toBe(400);
    expect((await ask(handler, 'a'.repeat(201))).status).toBe(400);
    expect((await ask(handler, 42)).status).toBe(400);
    expect((await handler(new Request('http://localhost/api/ask'))).status).toBe(405);
  });
});

describe('pressing Stop', () => {
  // Writes one word, then waits until it's told to stop, as Claude would between words.
  const endlessClient = () => {
    const client = { signal: null };
    client.beta = {
      messages: {
        stream(params, { signal }) {
          client.signal = signal;
          return {
            async *[Symbol.asyncIterator]() {
              yield { type: 'content_block_delta', delta: { type: 'text_delta', text: 'One' } };
              await new Promise((_, reject) => {
                signal.addEventListener('abort', () => reject(new Error('aborted')));
              });
            },
            finalMessage: async () => ({ stop_reason: 'end_turn' }),
          };
        },
      },
    };
    return client;
  };
  const post = (signal) =>
    new Request('http://localhost/api/ask', {
      method: 'POST',
      body: JSON.stringify({ question: 'modal', password: PASSWORD }),
      signal,
    });

  it('stops Claude when the request is cancelled, without logging a fault', async () => {
    const client = endlessClient();
    const logged = [];
    const visitor = new AbortController();
    const handler = createAskHandler({ client, log: (...args) => logged.push(args) });
    await handler(post(visitor.signal));
    expect(client.signal.aborted).toBe(false);
    visitor.abort();
    expect(client.signal.aborted).toBe(true);
    await new Promise((resolve) => setTimeout(resolve));
    expect(logged).toEqual([]);
  });

  it('stops Claude when nobody is reading the answer any more', async () => {
    const client = endlessClient();
    const response = await createAskHandler({ client })(post());
    const reader = response.body.getReader();
    await reader.read();
    await reader.cancel();
    expect(client.signal.aborted).toBe(true);
  });

  it('stops Claude when the browser closes a real connection', async () => {
    const client = endlessClient();
    const live = ROUTES['/api/ask'];
    ROUTES['/api/ask'] = createAskHandler({ client });
    const server = createServer((req, res) => respond(req, res, 'http://localhost'));
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    try {
      const visitor = new AbortController();
      const response = await fetch(`http://127.0.0.1:${server.address().port}/api/ask`, {
        method: 'POST',
        body: JSON.stringify({ question: 'modal', password: PASSWORD }),
        signal: visitor.signal,
      });
      await response.body.getReader().read();
      expect(client.signal.aborted).toBe(false);
      visitor.abort();
      await vi.waitFor(() => expect(client.signal.aborted).toBe(true));
    } finally {
      ROUTES['/api/ask'] = live;
      server.close();
    }
  });
});

describe('the limit on questions', () => {
  it('stops a visitor after 20 in an hour, then lets them back', async () => {
    let time = 0;
    const limiter = createLimiter({ now: () => time });
    for (let i = 0; i < 20; i++) expect(limiter('a')).toBe(true);
    expect(limiter('a')).toBe(false);
    expect(limiter('b')).toBe(true);
    time += 60 * 60 * 1000 + 1;
    expect(limiter('a')).toBe(true);
  });

  it('gives sources without an answer once reached', async () => {
    const client = fakeClient(['…']);
    const handler = createAskHandler({ client, limiter: () => false });
    const { events } = await ask(handler, 'modal', { 'x-real-ip': '1.2.3.4' });
    expect(events[1].reason).toBe('too-many-questions');
    expect(client.calls).toHaveLength(0);
  });
});

describe('the password for written answers', () => {
  const visitor = { 'x-real-ip': '1.2.3.4' };
  const reason = async (handler, password, headers = visitor) =>
    (await ask(handler, 'modal', headers, password)).events[1].reason;

  it.each([
    ['none is given', null, 'password-needed'],
    ['it is empty', '', 'password-needed'],
    ['it is not text', { length: 1 }, 'password-needed'],
    ['it is wrong', 'let me in', 'wrong-password'],
    ['only the capitals differ', PASSWORD.toUpperCase(), 'wrong-password'],
  ])('gives sources without asking Claude when %s', async (_, given, expected) => {
    const client = fakeClient(['…']);
    const { events } = await ask(createAskHandler({ client }), 'modal', visitor, given);
    expect(events.map((e) => e.type)).toEqual(['sources', 'unavailable']);
    expect(events[0].sources.length).toBeGreaterThan(0);
    expect(events[1].reason).toBe(expected);
    expect(client.calls).toHaveLength(0);
  });

  it.each([undefined, ''])('keeps written answers off when it is set to %j', async (password) => {
    const client = fakeClient(['…']);
    const handler = createHandler({ client, password });
    for (const given of ['', 'undefined', 'anything'])
      expect(await reason(handler, given)).toBe('not-set-up');
    expect(client.calls).toHaveLength(0);
  });

  it('refuses a visitor after 10 wrong ones in an hour, even with the right one', async () => {
    let time = 0;
    const client = fakeClient(['…']);
    const wrongPasswords = createLimiter({ perHour: 10, now: () => time });
    const handler = createAskHandler({ client, wrongPasswords });
    for (let i = 0; i < 10; i++) expect(await reason(handler, 'guess')).toBe('wrong-password');
    expect(await reason(handler, PASSWORD)).toBe('too-many-passwords');
    expect(client.calls).toHaveLength(0);
    // Someone else isn't affected.
    expect(await reason(handler, PASSWORD, { 'x-real-ip': '5.6.7.8' })).toBeUndefined();
    time += 60 * 60 * 1000 + 1;
    expect(await reason(handler, PASSWORD)).toBeUndefined();
  });

  it("doesn't use up questions while the password is missing or wrong", async () => {
    const limiter = createLimiter({ perHour: 1 });
    const handler = createAskHandler({ client: fakeClient(['…']), limiter });
    await reason(handler, null);
    await reason(handler, 'guess');
    expect(await reason(handler, PASSWORD)).toBeUndefined();
    expect(await reason(handler, PASSWORD)).toBe('too-many-questions');
  });
});

describe('a source excerpt', () => {
  it('lists the props of a Props section', () => {
    expect(
      excerpt({
        heading: 'Props',
        body: 'interface P {\n  /** Size. */\n  size?: string;\n  label: string;\n}',
      }),
    ).toBe('Props: size, label.');
  });

  it('keeps the words of a table', () => {
    expect(
      excerpt({
        heading: 'Variants',
        body: '| Variant | Use for |\n| --- | --- |\n| `primary` | The main action |',
      }),
    ).toBe('Variant · Use for · primary · The main action');
  });

  it('says when a section is only code', () => {
    expect(excerpt({ heading: 'Examples', body: '```tsx\n<Button />\n```' })).toBe(
      'Code examples.',
    );
  });

  it('is plain text, cut at a word', () => {
    const text = excerpt({
      heading: 'Usage',
      body:
        '- Use `variant="danger"` for **destructive** actions.\n\n```tsx\n<Button />\n```\n' +
        'word '.repeat(100),
    });
    expect(text).not.toMatch(/[`*<]/);
    expect(text.length).toBeLessThanOrEqual(221);
    expect(text.endsWith('word…')).toBe(true);
  });
});
