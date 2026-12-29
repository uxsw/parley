import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CheckboxGroup,
  Dialog,
  Link,
  RadioGroup,
  Select,
  Stack,
  Switch,
  Tabs,
  Textarea,
  TextInput,
} from '../../src';

function Settings() {
  const [open, setOpen] = useState(false);
  return (
    <Stack as="section" gap={4}>
      <h2>Settings</h2>
      <Tabs
        label="Settings"
        items={[
          {
            value: 'notifications',
            label: 'Notifications',
            content: (
              <Stack gap={4}>
                <Switch label="Email notifications" defaultChecked />
                <Switch label="Text messages" hint="Standard rates may apply" />
                <CheckboxGroup
                  legend="Tell me about"
                  name="topics"
                  options={[
                    { value: 'deadlines', label: 'Deadlines' },
                    { value: 'changes', label: 'Changes to my application' },
                    { value: 'news', label: 'News and updates' },
                  ]}
                  defaultValue={['deadlines']}
                />
              </Stack>
            ),
          },
          {
            value: 'region',
            label: 'Region',
            content: (
              <Stack gap={4}>
                <Select
                  label="Country"
                  placeholder="Choose a country"
                  options={[
                    { value: 'england', label: 'England' },
                    { value: 'scotland', label: 'Scotland' },
                    { value: 'wales', label: 'Wales' },
                    { value: 'northern-ireland', label: 'Northern Ireland' },
                  ]}
                />
                <RadioGroup
                  legend="Date format"
                  name="date-format"
                  inline
                  options={[
                    { value: 'dmy', label: '31/12/2026' },
                    { value: 'long', label: '31 December 2026' },
                  ]}
                />
              </Stack>
            ),
          },
          {
            value: 'account',
            label: 'Account',
            content: (
              <Stack gap={4} direction="row">
                <Button variant="secondary" onClick={() => setOpen(true)}>
                  Delete account
                </Button>
              </Stack>
            ),
          },
        ]}
      />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        role="alertdialog"
        title="Delete your account?"
        size="sm"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={() => setOpen(false)}>
              Keep account
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Delete account
            </Button>
          </>
        }
      >
        <p>Your applications and saved answers will be removed. You can’t undo this.</p>
      </Dialog>
    </Stack>
  );
}

export function App() {
  return (
    <Stack as="main" gap={10} className="playground">
      <Stack gap={3}>
        <h1>Parley playground</h1>
        <p>
          Components tested together. See the{' '}
          <Link href="https://parley.johncowen.co.uk/storybook/">Storybook</Link> for each one on
          its own.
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

      <Settings />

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
