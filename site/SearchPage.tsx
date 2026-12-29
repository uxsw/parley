import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { AiAnswer, Alert, Button, Card, Link, PromptField, Stack, TextInput } from '../src';
import { parseAnswer, readEvents, type Inline } from './answer';

// The search page: a showpiece for Parley, built with its own components. The answers come from
// mcp/ask.js (docs/search.md). Not part of Parley: never copy its CSS into components.

interface Source {
  n: number;
  name: string;
  heading: string;
  excerpt: string;
  url?: string;
}
type Event =
  | { type: 'sources'; sources: Source[] }
  | { type: 'answering' }
  | { type: 'text'; text: string }
  | { type: 'done' }
  | { type: 'unavailable'; reason: Reason };
type Reason =
  | 'not-set-up'
  | 'password-needed'
  | 'wrong-password'
  | 'too-many-passwords'
  | 'too-many-questions'
  | 'declined'
  | 'error';
// searching: only the documentation, for people without the password. The rest are AiAnswer's stages,
// except unavailable, when there's no written answer at all.
type Status =
  'idle' | 'searching' | 'waiting' | 'writing' | 'done' | 'stopped' | 'failed' | 'unavailable';

const MAX_LENGTH = 200;
const EXAMPLES = [
  'How should I confirm a delete?',
  'When should I use a switch?',
  'Which token is for secondary text?',
];

const REASONS: Record<Reason, { variant: 'info' | 'warning'; text: string }> = {
  'not-set-up': {
    variant: 'info',
    text: 'Written answers aren’t switched on here, so these are the sections that match best.',
  },
  'password-needed': {
    variant: 'info',
    text: 'Each answer AI writes costs money, so they’re for people who’ve been invited. Anyone can read the sections that match.',
  },
  // Only when a password that used to work stops working. A mistyped one gets an error on the field.
  'wrong-password': {
    variant: 'info',
    text: 'The password has changed since you last used it. Enter the new one to get a written answer.',
  },
  'too-many-passwords': {
    variant: 'warning',
    text: 'There have been too many wrong passwords, so written answers are off for you for up to an hour. Here are the sections that match best.',
  },
  'too-many-questions': {
    variant: 'info',
    text: 'You’ve asked a lot of questions in the last hour, so for now here are the sections that match, without a written answer.',
  },
  declined: {
    variant: 'warning',
    text: 'AI couldn’t answer that, so here are the sections that match best.',
  },
  error: {
    variant: 'warning',
    text: 'Something went wrong writing an answer, so here are the sections that match best.',
  },
};

const ANNOUNCEMENTS: Partial<Record<Status, string>> = {
  searching: 'Searching Parley’s documentation…',
  waiting: 'AI is writing an answer…',
  writing: 'AI is writing an answer…',
  done: 'Answer ready.',
  stopped: 'Stopped.',
  failed: 'Something went wrong, so the answer isn’t finished.',
};

// The shared password is remembered in this browser once it has worked, so people enter it once.
// Storage can be blocked, in which case it lasts until the page is closed.
const PASSWORD_KEY = 'parley-ask-password';
function readPassword() {
  try {
    return localStorage.getItem(PASSWORD_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}
function storePassword(password?: string) {
  try {
    if (password) localStorage.setItem(PASSWORD_KEY, password);
    else localStorage.removeItem(PASSWORD_KEY);
  } catch {
    // Blocked: it's still remembered while the page is open.
  }
}

function Parts({ parts, sources }: { parts: Inline[]; sources: Source[] }) {
  return parts.map((part, i): ReactNode => {
    if (part.type === 'code') return <code key={i}>{part.text}</code>;
    if (part.type === 'strong') return <strong key={i}>{part.text}</strong>;
    if (part.type === 'text') return part.text;
    const source = sources.find((s) => s.n === part.n);
    if (!source) return null;
    return (
      <sup key={i} className="ask__cite">
        <a
          href={`#source-${part.n}`}
          aria-label={`Source ${part.n}: ${source.name}, ${source.heading}`}
        >
          {part.n}
        </a>
      </sup>
    );
  });
}

function Answer({ text, sources }: { text: string; sources: Source[] }) {
  return parseAnswer(text).map((block, i) =>
    block.type === 'list' ? (
      <ul key={i}>
        {block.items.map((item, j) => (
          <li key={j}>
            <Parts parts={item} sources={sources} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        <Parts parts={block.parts} sources={sources} />
      </p>
    ),
  );
}

function About({ sources }: { sources: Source[] }) {
  return sources.length ? (
    <>
      <p>
        An AI model wrote this answer from the sections of Parley’s documentation listed under it.
        No one has checked it.
      </p>
      <p>The sections are quoted from the documentation, not written by AI.</p>
    </>
  ) : (
    <p>
      An AI model wrote this answer from Parley’s list of components, because no section of the
      documentation matched. No one has checked it.
    </p>
  );
}

export function SearchPage() {
  const [question, setQuestion] = useState('');
  const [asked, setAsked] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [sources, setSources] = useState<Source[]>([]);
  const [answer, setAnswer] = useState('');
  const [reason, setReason] = useState<Reason | null>(null);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const request = useRef<AbortController | null>(null);
  const password = useRef(readPassword());
  const questionInput = useRef<HTMLTextAreaElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);

  const remember = (value?: string) => {
    password.current = value;
    storePassword(value);
  };

  // With `entered`, asks the same question again using the password just typed. The results stay as
  // they are until the server has checked it, so the form doesn't vanish and come back.
  async function ask(text: string, entered?: string) {
    const q = text.trim();
    const problem = !q
      ? 'Enter a question.'
      : q.length > MAX_LENGTH &&
        `Your question is ${q.length} characters long. Shorten it to ${MAX_LENGTH} or fewer.`;
    if (problem) {
      setError(problem);
      questionInput.current?.focus();
      return;
    }
    setError('');
    setPasswordError('');
    setChecking(entered !== undefined);
    if (entered === undefined) {
      setQuestion(q);
      setAsked(q);
      // Without a password only the search runs, so nothing says that AI is writing.
      setStatus(password.current ? 'waiting' : 'searching');
      setSources([]);
      setAnswer('');
      setReason(null);
    }
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    let written = false;
    let ended = false;
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: q, password: entered ?? password.current }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
      await readEvents<Event>(response.body, (event) => {
        if (controller.signal.aborted) return;
        ended = event.type === 'done' || event.type === 'unavailable';
        if (event.type === 'sources') {
          setSources(event.sources);
        } else if (event.type === 'answering') {
          setStatus('waiting');
          setReason(null);
          if (entered === undefined) return;
          remember(entered);
          setChecking(false);
          // The form goes, so focus moves to where the answer is about to appear.
          resultsHeading.current?.focus();
        } else if (event.type === 'text') {
          written = true;
          setStatus('writing');
          setAnswer((a) => a + event.text);
        } else if (event.type === 'done') {
          setStatus('done');
        } else if (event.reason === 'error' && written) {
          setStatus('failed');
        } else {
          setChecking(false);
          if (event.reason === 'wrong-password') {
            if (entered !== undefined) {
              setPasswordError('That password isn’t right. Check it and try again.');
              passwordInput.current?.focus();
              return;
            }
            remember(undefined);
          }
          // The password is checked before the limit on questions, so it was right.
          if (event.reason === 'too-many-questions' && entered !== undefined) remember(entered);
          if (entered !== undefined) resultsHeading.current?.focus();
          setReason(event.reason);
          setStatus('unavailable');
        }
      });
      // The connection can close without saying why, which would look like it was still writing.
      if (!ended && !controller.signal.aborted) throw new Error('The answer was cut off');
    } catch (e) {
      if (controller.signal.aborted) return;
      console.error(e);
      setChecking(false);
      if (written) return setStatus('failed');
      setReason('error');
      setStatus('unavailable');
    }
  }

  // Closing the request also stops the AI at the other end (mcp/ask.js).
  const stop = () => {
    request.current?.abort();
    setStatus('stopped');
  };

  // The suggestions go once one is pressed, so focus moves to the question above the answer. Not to
  // the field, because on a phone that would open the keyboard over the answer.
  const suggest = (text: string) => {
    flushSync(() => void ask(text));
    resultsHeading.current?.focus();
  };

  const submitPassword = (event: FormEvent) => {
    event.preventDefault();
    const entered = passwordInput.current?.value.trim();
    if (entered) return ask(asked, entered);
    setPasswordError('Enter the password.');
    passwordInput.current?.focus();
  };

  const locked = reason === 'password-needed' || reason === 'wrong-password';
  const working = status === 'waiting' || status === 'writing';
  const announcement = reason ? REASONS[reason].text : (ANNOUNCEMENTS[status] ?? '');

  return (
    <div className="ask">
      <header className="ask__header">
        <a className="ask__home" href="/">
          <img className="ask__mark" src="/favicon.svg" alt="" />
          <img className="ask__wordmark" src="/parley-wordmark.svg" alt="Parley" />
        </a>
        <Link href="/storybook/" variant="subtle">
          Storybook
        </Link>
      </header>

      <main className="ask__main" data-type-scale="content">
        <Stack gap={10}>
          <Stack gap={3}>
            <h1>Ask Parley</h1>
            <p className="ask__lede">
              Questions about Parley’s components, tokens and guidance, answered from its
              documentation.
            </p>
          </Stack>

          <Stack gap={4}>
            <PromptField
              ref={questionInput}
              label="Your question"
              hint="AI writes the answers from Parley’s documentation. It can get things wrong."
              name="question"
              value={question}
              error={error || undefined}
              onValueChange={setQuestion}
              onSend={ask}
              working={working}
              onStop={stop}
            />

            {status === 'idle' && (
              <Stack gap={2}>
                <p id="suggestions" className="ask__hint">
                  Or try one of these:
                </p>
                <Stack direction="row" gap={2} role="group" aria-labelledby="suggestions">
                  {EXAMPLES.map((example) => (
                    <Button
                      key={example}
                      variant="secondary"
                      size="sm"
                      shape="round"
                      onClick={() => suggest(example)}
                    >
                      {example}
                    </Button>
                  ))}
                </Stack>
              </Stack>
            )}
          </Stack>

          <p className="pl-visually-hidden" role="status">
            {announcement}
          </p>

          {status !== 'idle' && (
            <Stack as="section" gap={6} aria-labelledby="results-heading">
              <h2 id="results-heading" ref={resultsHeading} tabIndex={-1}>
                {asked}
              </h2>

              {reason && locked ? (
                <Card title="Written answers need a password" headingLevel={3}>
                  <Stack gap={4}>
                    <p>{REASONS[reason].text}</p>
                    <form className="ask__form" onSubmit={submitPassword} noValidate>
                      <TextInput
                        ref={passwordInput}
                        id="ask-password"
                        label="Password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        error={passwordError || undefined}
                      />
                      <Button
                        type="submit"
                        size="lg"
                        loading={checking}
                        loadingLabel="Checking the password"
                      >
                        Get the answer
                      </Button>
                    </form>
                  </Stack>
                </Card>
              ) : reason ? (
                <Alert variant={REASONS[reason].variant}>{REASONS[reason].text}</Alert>
              ) : status === 'searching' ? (
                <p className="ask__hint">Searching the docs…</p>
              ) : (
                status !== 'unavailable' && (
                  <AiAnswer
                    status={status}
                    about={<About sources={sources} />}
                    note={
                      sources.length
                        ? 'Written by AI from Parley’s documentation. It can be wrong, so check the sections below.'
                        : 'Written by AI from Parley’s list of components. It can be wrong.'
                    }
                  >
                    {answer && <Answer text={answer} sources={sources} />}
                  </AiAnswer>
                )
              )}

              {sources.length > 0 && (
                <Stack gap={3}>
                  <h3>From the documentation</h3>
                  <ol className="ask__sources">
                    {sources.map((source) => (
                      <Card
                        key={source.n}
                        as="li"
                        id={`source-${source.n}`}
                        headingLevel={4}
                        href={source.url}
                        title={
                          <>
                            <span className="ask__number">{source.n}</span> {source.name}:{' '}
                            {source.heading}
                          </>
                        }
                      >
                        <p>{source.excerpt}</p>
                      </Card>
                    ))}
                  </ol>
                </Stack>
              )}
            </Stack>
          )}
        </Stack>
      </main>
    </div>
  );
}
