import { useState } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  Link,
  RadioGroup,
  Select,
  Showcase,
  Stack,
  Switch,
  Tabs,
  TextInput,
  type ShowcaseItem,
} from '../../../src';

interface Entry {
  name: string;
  summary: string;
  href: string;
}

/** Working components, then every component in a list you can search. */
export function Library({ components }: { components: Entry[] }) {
  const [query, setQuery] = useState('');
  const item = (name: string, example: ShowcaseItem['example']): ShowcaseItem => {
    const { summary, href } = components.find((c) => c.name === name)!;
    return { title: name, href, example, text: summary };
  };
  const words = query.toLowerCase().trim().replace(/\s+/g, ' ');
  const spaced = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  const found = components.filter((c) =>
    [c.name.toLowerCase(), spaced(c.name), c.summary.toLowerCase()].some((t) => t.includes(words)),
  );
  return (
    <>
      <Showcase
        items={[
          item(
            'Button',
            <Stack direction="row" gap={3}>
              <Button>Publish</Button>
              <Button variant="secondary">Preview</Button>
            </Stack>,
          ),
          item(
            'Select',
            <Select
              label="Remind me"
              defaultValue="week"
              options={[
                { value: 'day', label: 'Every day' },
                { value: 'week', label: 'Every week' },
                { value: 'month', label: 'Every month' },
              ]}
            />,
          ),
          item(
            'Tabs',
            <Tabs
              label="Example"
              items={[
                { value: 'a', label: 'Overview', content: <p>What it’s for.</p> },
                { value: 'b', label: 'Usage', content: <p>How to use it well.</p> },
              ]}
            />,
          ),
          item('TextInput', <TextInput label="Project name" placeholder="Try typing here" />),
          item(
            'RadioGroup',
            <RadioGroup
              legend="Spacing"
              name="spacing"
              defaultValue="cosy"
              options={[
                { value: 'tight', label: 'Tight' },
                { value: 'cosy', label: 'Comfortable' },
              ]}
            />,
          ),
          item(
            'Switch',
            <Stack gap={3}>
              <Switch label="Email me updates" defaultChecked />
              <Switch label="Weekly summary" />
            </Stack>,
          ),
          item(
            'Checkbox',
            <Stack gap={3}>
              <Checkbox label="Works by keyboard" defaultChecked />
              <Checkbox label="Works at 200% zoom" />
            </Stack>,
          ),
          item(
            'Alert',
            <Alert variant="success" title="Changes saved">
              Your page is up to date.
            </Alert>,
          ),
        ]}
      />
      <div className="site-library__index">
        <div className="site-library__find">
          <TextInput
            type="search"
            label={`Find one of all ${components.length} components`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <p role="status">
            {words ? `${found.length} ${found.length === 1 ? 'match' : 'matches'}` : ''}
          </p>
        </div>
        {found.length ? (
          <ul>
            {found.map((c) => (
              <li key={c.name}>
                <Link href={c.href} variant="subtle">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>Nothing matches “{query}”. Try a simpler word, such as “menu” or “field”.</p>
        )}
      </div>
    </>
  );
}
