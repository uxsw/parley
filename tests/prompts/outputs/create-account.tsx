// Baseline output for tests/prompts/create-account.json (written by Claude from parley.md).
import { useRef, useState, type FormEvent } from 'react';
import { Button, Checkbox, Link, Stack, TextInput } from 'parley';

export function CreateAccount() {
  const terms = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();

  const submit = (event: FormEvent) => {
    if (terms.current?.checked) return;
    event.preventDefault();
    setError('Agree to the terms and conditions to continue');
    terms.current?.focus();
  };

  return (
    <form method="post" noValidate onSubmit={submit}>
      <Stack gap={6}>
        <TextInput label="Email address" name="email" type="email" autoComplete="email" />
        <Checkbox
          ref={terms}
          name="terms"
          error={error}
          onChange={() => setError(undefined)}
          label={
            <>
              I agree to the{' '}
              <Link href="/terms" external>
                terms and conditions
              </Link>
            </>
          }
        />
        <Button type="submit" size="lg">
          Create account
        </Button>
      </Stack>
    </form>
  );
}
