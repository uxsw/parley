import { decisions, findDecisions } from '../../../mcp/search.js';
import docs from '../../../src/generated/docs.json';

// What the home page quotes from Parley's own files. It's read from them, so it can't drift, and the build fails if a
// line it quotes has gone.

const plain = (text: string) => text.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

/** A list's items, each on one line. */
const items = (body: string) =>
  body
    .split(/\n(?=\s*- )/)
    .map((item) =>
      plain(
        item
          .replace(/\s+/g, ' ')
          .replace(/^\s*- /, '')
          .trim(),
      ),
    )
    .filter(Boolean);

const quote = (list: string[], words: string) => {
  const found = list.find((item) => item.includes(words));
  if (!found)
    throw new Error(`The home page quotes "${words}", which has gone: www/src/home/evidence.ts`);
  return found;
};

export const question = 'table phone';
const [answer] = findDecisions(question);
const answered = items(answer.body);

/** What an AI tool gets when it asks why Table works as it does on a phone, shortened. */
export const lookup = {
  title: answer.title,
  date: answer.date,
  stands: answer.status === 'stands',
  lines: [quote(answered, 'turns rows into cards'), quote(answered, 'Small screens:')],
};

const table = decisions.find(({ title }) => title.startsWith('Table,'))!;
const logged = items(table.body);
export const log = {
  title: table.title,
  date: table.date,
  lines: ['Question:', 'Outcome:', 'Left out:'].map((label) => {
    const line = quote(logged, label);
    return {
      label: label.slice(0, -1),
      text: capital(line.slice(line.indexOf(label) + label.length).trim()),
    };
  }),
};

const { sections } = docs.components.find(({ name }) => name === 'Table')!;
const section = (heading: string) => ({
  heading,
  lines: items(sections.find((s) => s.heading === heading)!.body).slice(0, 2),
});
export const guidance = [section('When to use'), section('When not to use')];
