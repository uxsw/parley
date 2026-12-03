// Baseline output for tests/prompts/form-contact.json (written by Claude from pilotlight.md).
import { Alert, Button, Stack, Textarea, TextInput } from 'pilotlight';

export function ContactForm() {
  return (
    <form noValidate>
      <Stack gap={6}>
        <Alert variant="danger" title="There is a problem" headingLevel={2} tabIndex={-1}>
          <ul>
            <li>
              <a href="#email">
                Enter an email address in the correct format, like name@example.com
              </a>
            </li>
          </ul>
        </Alert>
        <TextInput label="Full name" name="name" autoComplete="name" />
        <TextInput
          id="email"
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          hint="We’ll only use this to reply to you"
          error="Enter an email address in the correct format, like name@example.com"
        />
        <Textarea label="Your message" name="message" />
        <Stack direction="row" gap={3}>
          <Button type="submit">Send</Button>
          <Button variant="tertiary">Cancel</Button>
        </Stack>
      </Stack>
    </form>
  );
}
