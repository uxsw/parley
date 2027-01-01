// Looks things up in Parley's docs. Nothing here knows about MCP, so a search page can use it too.
//
// Reads two generated files: src/generated/docs.json (npm run ai-docs) and tokens.json (npm run tokens).

import config from '../parley.config.json' with { type: 'json' };
import docs from '../src/generated/docs.json' with { type: 'json' };
import tokenData from '../src/generated/tokens.json' with { type: 'json' };

export const { components, decisions, guides, recipes } = docs;
// Recipes are documented the same way as components, so they're found the same way.
const building = [...recipes, ...components];
const { tokens } = tokenData;

/** "TextInput", "text-input" and "text input" all become "textinput". */
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const kebab = (s) => s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

export const storybookUrl = (component) =>
  config.siteUrl && `${config.siteUrl}/storybook/?path=/docs/${component.storyId}--docs`;

/** A component or a recipe, by name. */
export function findComponent(name) {
  const wanted = squash(name).replace(/^pl/, '');
  if (!wanted) return undefined;
  return (
    building.find((c) => squash(c.name) === wanted) ??
    // Plurals: "buttons", "checkboxes".
    building.find((c) => [`${squash(c.name)}s`, `${squash(c.name)}es`].includes(wanted))
  );
}

export const componentTokens = (component) =>
  tokens.filter((t) => t.tier === 'component' && t.path.startsWith(`${kebab(component.name)}.`));

/** Where a person can read a search result in full. */
export function sourceUrl({ kind, name }) {
  if (kind === 'component') return storybookUrl(findComponent(name));
  const guide = findGuide(name);
  if (guide.source === 'parley.md') return config.siteUrl && `${config.siteUrl}/parley.md`;
  return config.repoUrl && `${config.repoUrl}/blob/main/${encodeURI(guide.source)}`;
}

export function findGuide(title) {
  const wanted = squash(title);
  return guides.find((g) => squash(g.title) === wanted || squash(g.source) === wanted);
}

// Words people use that the docs don't. Matches on these count for less than the words typed.
const SYNONYMS = {
  accessibility: ['a11y', 'accessible', 'wcag', 'keyboard'],
  banner: ['alert'],
  checkmark: ['checkbox'],
  corner: ['radius', 'beak'],
  create: ['proposal'],
  columns: ['grid'],
  cta: ['button', 'action'],
  delete: ['destructive', 'danger'],
  dropdown: ['select'],
  font: ['type', 'typography'],
  missing: ['proposal'],
  modal: ['dialog'],
  navbar: ['header', 'navigation'],
  notification: ['alert'],
  pattern: ['recipe'],
  popup: ['dialog'],
  property: ['props', 'variant'],
  properties: ['props', 'variant'],
  remove: ['destructive', 'danger'],
  rounded: ['radius'],
  rounding: ['radius'],
  spacing: ['space', 'gap', 'stack'],
  theme: ['rebrand'],
  toggle: ['switch'],
  typeahead: ['combobox'],
};
const STOP_WORDS = new Set(
  (
    'a about an and any are as at be by can do does for from has have how i if in is it its me my ' +
    'of on or parley should tell that the there this to use we what when where which who why with you'
  ).split(' '),
);

const stem = (w) =>
  w.length > 4
    ? w
        .replace(/(?:ies)$/, 'y')
        .replace(/(?:ing|es|ed|s)$/, '')
        .replace(/e$/, '')
    : w;
const rawWords = (text) =>
  text
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replaceAll('colour', 'color') // token names say color, the prose says colour
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP_WORDS.has(w));
const words = (text) => rawWords(text).map(stem);

function queryTerms(query) {
  const terms = new Map();
  for (const w of rawWords(query)) {
    terms.set(stem(w), 1);
    for (const s of SYNONYMS[w] ?? SYNONYMS[w.replace(/s$/, '')] ?? [])
      if (!terms.has(stem(s))) terms.set(stem(s), 0.5);
  }
  return terms;
}

/** Counts the words of each entry, and how rare each word is among them all. */
function createIndex(list) {
  const entries = list.map((entry) => {
    // The name and heading count for more than the body.
    const name = words(entry.name);
    const heading = words(entry.heading);
    const all = [
      ...name,
      ...name,
      ...name,
      ...heading,
      ...heading,
      ...heading,
      ...words(entry.body),
    ];
    const counts = new Map();
    for (const w of all) counts.set(w, (counts.get(w) ?? 0) + 1);
    return { ...entry, nameTerms: name, counts, length: all.length };
  });
  const averageLength = entries.reduce((n, e) => n + e.length, 0) / entries.length;
  const rarity = (term) => {
    const n = entries.filter((e) => e.counts.has(term)).length;
    return Math.log(1 + (entries.length - n + 0.5) / (n + 0.5));
  };

  /**
   * Finds the entries that best match a query, by keyword (the standard BM25 ranking: rare words
   * count for more, and long entries don't win just by being long). `adjust` can weigh an entry.
   */
  return (typed, limit, adjust) => {
    const terms = [...typed].map(([term, weight]) => [term, weight * rarity(term)]);
    return entries
      .map((entry) => {
        let score = 0;
        for (const [term, weight] of terms) {
          const n = entry.counts.get(term) ?? 0;
          score += (weight * n * 2.2) / (n + 1.2 * (0.25 + (0.75 * entry.length) / averageLength));
        }
        return { entry, score: score * adjust(entry) };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  };
}

/** Every section of every document, each carrying the name of the document it came from. */
const searchSections = createIndex([
  ...building.flatMap((c) => [
    { kind: 'component', name: c.name, heading: 'Summary', body: c.summary },
    { kind: 'component', name: c.name, heading: 'Props', body: c.props },
    ...c.sections.map((s) => ({ kind: 'component', name: c.name, ...s })),
  ]),
  ...guides.flatMap((g) =>
    g.sections.map((s) => ({ kind: 'guide', name: g.title, audience: g.audience, ...s })),
  ),
]);

/** Finds the sections of guidance that best match a query. */
export function searchDocs(query, { limit = 5 } = {}) {
  const typed = queryTerms(query);
  return searchSections(typed, limit, (entry) => {
    // A component named in the query is probably what it's about. Most questions are about using
    // Parley, so guides about changing it come lower.
    const named = entry.kind === 'component' && entry.nameTerms.every((w) => typed.get(w) === 1);
    return (named ? 1.5 : 1) * (entry.audience === 'changing' ? 0.6 : 1);
  }).map(({ entry: { kind, name, heading, body, audience }, score }) => ({
    kind,
    name,
    heading,
    body,
    audience,
    score,
  }));
}

const searchDecisions = createIndex(
  decisions.map((decision) => ({
    name: decision.title,
    heading: '',
    body: decision.body,
    decision,
  })),
);

/**
 * Finds the decisions that best match a query. Kept apart from searchDocs, so a question about using
 * Parley is never answered with a decision that no longer stands.
 */
export const findDecisions = (query, { limit = 3 } = {}) =>
  searchDecisions(queryTerms(query), limit, ({ decision }) =>
    decision.status === 'replaced' ? 0.5 : 1,
  ).map(({ entry }) => entry.decision);

/**
 * Finds tokens by words in their name or description. Only tokens people may use directly: palette
 * colours and component tokens are left out, because Parley's rules say not to reach for them.
 */
export function findTokens(query) {
  const usable = tokens.filter(
    (t) =>
      t.tier !== 'component' &&
      !(t.tier === 'primitive' && t.type === 'color') &&
      !/^font-size-(ui|content)/.test(t.path),
  );
  const wanted = rawWords(query).map((w) => ({ any: [w, ...(SYNONYMS[w] ?? [])].map(stem) }));
  if (!wanted.length) return usable;
  return usable.filter((t) => {
    const has = new Set(words(`${t.path} ${t.type} ${t.description}`));
    return wanted.every(({ any }) => any.some((w) => has.has(w)));
  });
}
