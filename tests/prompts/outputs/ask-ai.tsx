// Baseline output for tests/prompts/ask-ai.json (written by Claude from parley.md).
import { useRef, useState } from 'react';
import { AiLabel, PromptField, Stack } from 'parley';

type Ask = (question: string, signal: AbortSignal) => Promise<string>;

export function AskAboutInvoices({ ask }: { ask: Ask }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [working, setWorking] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController>(null);

  const send = async (value: string) => {
    if (!value.trim()) {
      setError('Enter a question.');
      input.current?.focus();
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setError('');
    setAnswer('');
    setWorking(true);
    setStatus('AI is writing an answer…');
    try {
      setAnswer(await ask(value, controller.signal));
      setStatus('Answer ready.');
    } catch {
      if (controller.signal.aborted) {
        setStatus('Stopped.');
      } else {
        setStatus('');
        setError('We couldn’t get an answer. Try again.');
      }
    } finally {
      setWorking(false);
    }
  };

  return (
    <Stack gap={4}>
      <PromptField
        ref={input}
        label="Ask about your invoices"
        hint="AI answers from your invoices. It can get things wrong."
        error={error}
        value={question}
        onValueChange={setQuestion}
        onSend={send}
        working={working}
        onStop={() => request.current?.abort()}
      />
      <p role="status">{status}</p>
      {answer && (
        <Stack as="section" gap={3} aria-labelledby="answer-title">
          <Stack direction="row" gap={3} align="center">
            <h2 id="answer-title">Answer</h2>
            <AiLabel label="AI: about this answer">
              <p>AI wrote this from your invoices. No one has checked it.</p>
            </AiLabel>
          </Stack>
          <p>{answer}</p>
          <p>Written by AI. It can be wrong, so check it against the invoice.</p>
        </Stack>
      )}
    </Stack>
  );
}
