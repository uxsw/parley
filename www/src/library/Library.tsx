import { useState } from 'react';
import { Grid, Link, Showcase, Stack, TextInput } from '../../../src';
import { examples } from './examples';
import type { Entry, Group } from './groups';

const spaced = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2');
const matches = (words: string, { name, summary }: Entry) =>
  [name, spaced(name), summary].some((text) => text.toLowerCase().includes(words));

/** Every component by what it's for, with one search across them all. */
export function Library({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().trim().replace(/\s+/g, ' ');
  const found = groups
    .map((group) => ({ ...group, entries: group.entries.filter((e) => matches(words, e)) }))
    .filter(({ entries }) => entries.length);
  const count = found.reduce((sum, { entries }) => sum + entries.length, 0);
  return (
    <div className="site-library">
      <div className="site-library__top">
        <div className="site-library__find">
          <TextInput
            type="search"
            label="Find a component"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <p role="status">{words ? `${count} ${count === 1 ? 'match' : 'matches'}` : ''}</p>
        </div>
        {found.length > 1 && (
          <nav aria-label="Kinds of component">
            <Stack as="ul" direction="row" gap={4} className="site-library__kinds">
              {found.map(({ id, title }) => (
                <li key={id}>
                  <Link href={`#${id}`}>{title}</Link>
                </li>
              ))}
            </Stack>
          </nav>
        )}
      </div>
      {found.map(({ id, title, text, entries }) => {
        const live = entries.filter(({ name }) => name in examples);
        const listed = entries.filter(({ name }) => !(name in examples));
        return (
          <section key={id} id={id} className="site-library__group">
            <Stack gap={2}>
              <h2>{title}</h2>
              {text && <p>{text}</p>}
            </Stack>
            {live.length > 0 && (
              <Showcase
                items={live.map(({ name, href, summary }) => ({
                  title: name,
                  href,
                  text: summary,
                  ...examples[name],
                }))}
              />
            )}
            {listed.length > 0 && (
              <Grid as="ul">
                {listed.map(({ name, href, summary }) => (
                  <Stack as="li" gap={1} key={name}>
                    <h3>
                      <Link href={href}>{name}</Link>
                    </h3>
                    <p>{summary}</p>
                  </Stack>
                ))}
              </Grid>
            )}
          </section>
        );
      })}
      {!found.length && (
        <p>Nothing matches “{query}”. Try a simpler word, such as “menu” or “field”.</p>
      )}
    </div>
  );
}
