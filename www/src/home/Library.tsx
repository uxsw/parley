import { useState, type ReactNode } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  RadioGroup,
  Select,
  Stack,
  Switch,
  Tabs,
  TextInput,
} from '../../../src';

interface Entry {
  name: string;
  summary: string;
  href: string;
}

const Specimen = ({ entry, children }: { entry: Entry; children: ReactNode }) => (
  <li className="site-library__item">
    <div className="site-library__live">{children}</div>
    <h3>
      <a href={entry.href}>{entry.name}</a>
    </h3>
    <p>{entry.summary}</p>
  </li>
);

/** Working components, then every component in a list you can search. */
export function Library({ components }: { components: Entry[] }) {
  const [query, setQuery] = useState('');
  const get = (name: string) => components.find((c) => c.name === name)!;
  const words = query.toLowerCase().trim().replace(/\s+/g, ' ');
  const spaced = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  const found = components.filter((c) =>
    [c.name.toLowerCase(), spaced(c.name), c.summary.toLowerCase()].some((t) => t.includes(words)),
  );
  return (
    <>
      <ul className="site-library">
        <Specimen entry={get('Button')}>
          <Stack direction="row" gap={3}>
            <Button>Publish</Button>
            <Button variant="secondary">Preview</Button>
          </Stack>
        </Specimen>
        <Specimen entry={get('Select')}>
          <Select
            label="Remind me"
            defaultValue="week"
            options={[
              { value: 'day', label: 'Every day' },
              { value: 'week', label: 'Every week' },
              { value: 'month', label: 'Every month' },
            ]}
          />
        </Specimen>
        <Specimen entry={get('Tabs')}>
          <Tabs
            label="Example"
            items={[
              { value: 'a', label: 'Overview', content: <p>What it’s for.</p> },
              { value: 'b', label: 'Usage', content: <p>How to use it well.</p> },
            ]}
          />
        </Specimen>
        <Specimen entry={get('TextInput')}>
          <TextInput label="Project name" placeholder="Try typing here" />
        </Specimen>
        <Specimen entry={get('RadioGroup')}>
          <RadioGroup
            legend="Spacing"
            name="spacing"
            defaultValue="cosy"
            options={[
              { value: 'tight', label: 'Tight' },
              { value: 'cosy', label: 'Comfortable' },
            ]}
          />
        </Specimen>
        <Specimen entry={get('Switch')}>
          <Stack gap={3}>
            <Switch label="Email me updates" defaultChecked />
            <Switch label="Weekly summary" />
          </Stack>
        </Specimen>
        <Specimen entry={get('Checkbox')}>
          <Stack gap={3}>
            <Checkbox label="Works by keyboard" defaultChecked />
            <Checkbox label="Works at 200% zoom" />
          </Stack>
        </Specimen>
        <Specimen entry={get('Alert')}>
          <Alert variant="success" title="Changes saved">
            Your page is up to date.
          </Alert>
        </Specimen>
      </ul>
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
                <a href={c.href}>{c.name}</a>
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
