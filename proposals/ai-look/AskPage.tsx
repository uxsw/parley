import { useEffect, useId, useRef, useState } from 'react';
import { Button, Card, Stack } from '../../src';
import { AiAnswer } from './AiAnswer';
import { PromptField } from './PromptField';
import { ABOUT, SAMPLES, sampleFor, type Source } from './samples';

type Status = 'idle' | 'waiting' | 'writing' | 'done' | 'stopped' | 'locked';

/** Sections found by an ordinary search. Not AI, so they are plain. */
function Sources({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return (
    <Stack gap={3}>
      <h3>From the documentation</h3>
      {sources.map((s) => (
        <Card key={s.heading} headingLevel={4} title={`${s.name}: ${s.heading}`}>
          <p>{s.excerpt}</p>
        </Card>
      ))}
    </Stack>
  );
}

const ANNOUNCEMENTS: Record<Status, string> = {
  idle: '',
  waiting: 'AI is writing an answer',
  writing: 'AI is writing an answer',
  done: 'Answer ready',
  stopped: 'Stopped',
  locked: 'Written answers need a password. The sections that match are below.',
};

export interface AskPageProps {
  /** Milliseconds before the first word. */
  wait?: number;
  /** Milliseconds between words. */
  pace?: number;
  /** Someone without the password, who gets the matching sections and no written answer. */
  locked?: boolean;
}

/** The Ask page with the AI look, using sample answers. */
export function AskPage({ wait = 2500, pace = 45, locked = false }: AskPageProps) {
  const [question, setQuestion] = useState('');
  const [asked, setAsked] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [words, setWords] = useState(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const headingId = useId();
  const suggestionsId = useId();

  const { answer, sources } = sampleFor(asked);
  const all = answer.split(' ');

  useEffect(() => {
    if (status === 'waiting') {
      const timer = setTimeout(() => setStatus('writing'), wait);
      return () => clearTimeout(timer);
    }
    if (status !== 'writing') return;
    const timer = setTimeout(() => {
      if (words < all.length) setWords(words + 1);
      else setStatus('done');
    }, pace);
    return () => clearTimeout(timer);
  }, [status, words, all.length, wait, pace]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) {
      setError('Enter a question.');
      input.current?.focus();
      return;
    }
    setError('');
    setQuestion(q);
    setAsked(q);
    setWords(0);
    setStatus(locked ? 'locked' : 'waiting');
  };

  // The suggestions go once one is pressed, so focus moves to the question it filled in.
  const suggest = (text: string) => {
    ask(text);
    input.current?.focus();
  };

  const working = status === 'waiting' || status === 'writing';

  return (
    <div data-type-scale="content">
      <Stack gap={10}>
        <Stack gap={3}>
          <h1>Ask Polly</h1>
          <p>Polly knows Parley’s components, tokens and guidance.</p>
        </Stack>

        <Stack gap={4}>
          <PromptField
            ref={input}
            label="Your question"
            hint="AI writes the answers from Parley’s documentation. It can get things wrong."
            error={error || undefined}
            value={question}
            onValueChange={setQuestion}
            onSubmit={ask}
            working={working}
            onStop={() => setStatus('stopped')}
          />
          {status === 'idle' && (
            <Stack gap={2}>
              <p id={suggestionsId}>Or try one of these:</p>
              <Stack direction="row" gap={2} role="group" aria-labelledby={suggestionsId}>
                {SAMPLES.map((s) => (
                  <Button
                    key={s.question}
                    variant="secondary"
                    size="sm"
                    shape="round"
                    onClick={() => suggest(s.question)}
                  >
                    {s.question}
                  </Button>
                ))}
              </Stack>
            </Stack>
          )}
        </Stack>

        <p className="pl-visually-hidden" role="status">
          {ANNOUNCEMENTS[status]}
        </p>

        {status !== 'idle' && (
          <Stack as="section" gap={6} aria-labelledby={headingId}>
            <h2 id={headingId}>{asked}</h2>
            {status === 'locked' ? (
              <Card title="Written answers need a password" headingLevel={3}>
                <p>
                  Each answer AI writes costs money, so they’re for people who’ve been invited.
                  Anyone can read the sections that match.
                </p>
              </Card>
            ) : (
              <AiAnswer
                status={status}
                about={ABOUT}
                note="Written by AI from Parley’s documentation. It can be wrong, so check the sections below."
              >
                {words > 0 && <p>{all.slice(0, words).join(' ')}</p>}
              </AiAnswer>
            )}
            <Sources sources={sources} />
          </Stack>
        )}
      </Stack>
    </div>
  );
}
