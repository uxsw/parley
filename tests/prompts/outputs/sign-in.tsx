// Baseline output for tests/prompts/sign-in.json (written by Claude from parley.md).
import { Button, Stack, TextInput } from 'parley';

export function SignIn() {
  return (
    <Stack gap={6}>
      <TextInput label="Workspace ID" defaultValue="acme-4821" readOnly />
      <form method="post">
        <Stack gap={6}>
          <TextInput label="Email address" name="email" type="email" autoComplete="username" />
          <TextInput
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
          />
          <Button type="submit" size="lg">
            Sign in
          </Button>
        </Stack>
      </form>
    </Stack>
  );
}
