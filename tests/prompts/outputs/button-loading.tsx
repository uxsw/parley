// Baseline output for tests/prompts/button-loading.json (written by Claude from parley.md).
import { useState, type FormEvent } from 'react';
import { Alert, Button, Stack, TextInput } from 'parley';

export function InviteTeammate({ onSend }: { onSend: (email: string) => Promise<void> }) {
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email'));
    setSending(true);
    setFailed(false);
    try {
      await onSend(email);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={send}>
      <Stack gap={4}>
        {failed && (
          <Alert variant="danger" live="polite">
            The invite wasn’t sent. Try again.
          </Alert>
        )}
        <TextInput label="Email address" name="email" type="email" autoComplete="off" />
        <Stack direction="row" gap={3}>
          <Button type="submit" loading={sending}>
            Send invite
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}
