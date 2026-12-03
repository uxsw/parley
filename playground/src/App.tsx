import { Alert, Button, Card, Link, Stack, Textarea, TextInput } from '../../src';

export function App() {
  return (
    <Stack as="main" gap={10} className="playground">
      <Stack gap={3}>
        <h1>Pilotlight playground</h1>
        <p>
          Components tested together. See the{' '}
          <Link href="https://pilotlight.johncowen.co.uk">Storybook</Link> for each one on its own.
        </p>
      </Stack>

      <Stack as="section" gap={4}>
        <h2>Services</h2>
        <ul className="playground__grid">
          {['Renew a licence', 'Report a change', 'Pay a fee'].map((t) => (
            <Card key={t} as="li" title={t} href={`#${t}`} surface="default">
              <p>Short description of the service.</p>
            </Card>
          ))}
        </ul>
      </Stack>

      <form noValidate data-surface="subtle" className="playground__panel">
        <Stack gap={6}>
          <h2>Contact us</h2>
          <Alert variant="danger" title="There is a problem" headingLevel={3}>
            <ul>
              <li>
                <a href="#email">Enter an email address in the correct format</a>
              </li>
            </ul>
          </Alert>
          <TextInput label="Full name" autoComplete="name" />
          <TextInput
            id="email"
            label="Email address"
            type="email"
            autoComplete="email"
            defaultValue="jo@"
            error="Enter an email address in the correct format, like name@example.com"
          />
          <Textarea label="Your message" hint="Don’t include personal or financial details" />
          <Stack direction="row" gap={3}>
            <Button type="submit">Send message</Button>
            <Button variant="tertiary">Cancel</Button>
          </Stack>
        </Stack>
      </form>

      <Stack data-surface="inverse" gap={6} className="playground__panel">
        <h2>Inverse surface</h2>
        <Alert variant="success" title="Message sent">
          We’ll reply within 2 working days.
        </Alert>
        <Stack direction="row" gap={3}>
          <Button shape="round">Get started</Button>
          <Button shape="round" variant="secondary">
            Learn more
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
