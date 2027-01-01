import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { handleRequest } from '../../mcp/server.js';
import {
  components,
  decisions,
  recipes,
  findDecisions,
  findTokens,
  searchDocs,
} from '../../mcp/search.js';
import { readDecisions } from '../../scripts/decisions.js';

// Uses the official MCP client, as Claude or Cursor would, with requests going straight to the
// server's code instead of over the network.

const ADDRESS = 'http://localhost/mcp';
const client = new Client({ name: 'parley-tests', version: '1.0.0' });
const call = async (name, args = {}) => {
  const result = await client.callTool({ name, arguments: args });
  return { text: result.content[0].text, isError: Boolean(result.isError) };
};

beforeAll(() =>
  client.connect(
    new StreamableHTTPClientTransport(new URL(ADDRESS), {
      fetch: (url, init) => handleRequest(new Request(url, init)),
    }),
  ),
);
afterAll(() => client.close());

describe('the MCP server', () => {
  it('offers its tools, all read-only, and says how to use them', async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual([
      'find_decisions',
      'find_tokens',
      'get_component',
      'get_guide',
      'list_components',
      'search_docs',
    ]);
    expect(tools.every((t) => t.annotations.readOnlyHint)).toBe(true);
    expect(client.getInstructions()).toContain('get_component');
  });

  it('lists every recipe, then every component', async () => {
    const { text } = await call('list_components');
    for (const c of [...recipes, ...components]) expect(text).toContain(`- ${c.name} (`);
    expect(text.indexOf('- Header (')).toBeLessThan(text.indexOf('- Button ('));
  });

  it('says to look for a recipe first', async () => {
    expect(client.getInstructions()).toContain('Look for a recipe first');
    const { text } = await call('get_guide', { title: 'Parley: guidelines for building UI' });
    expect(text).toContain('Look for a recipe first');
  });

  it('returns what each recipe is made of', async () => {
    for (const r of recipes) {
      const { text } = await call('get_component', { name: r.name });
      expect(text, r.name).toContain("## What it's made of");
    }
  });

  it('returns props, guidance and tokens for every component', async () => {
    for (const c of components) {
      const { text, isError } = await call('get_component', { name: c.name });
      expect(isError).toBe(false);
      for (const part of ['## Props', '## When to use', '## Accessibility', '## Examples'])
        expect(text, c.name).toContain(part);
      // Layout primitives have no tokens of their own.
      if (!['Stack', 'Grid', 'Container'].includes(c.name))
        expect(text, c.name).toContain('## Tokens');
    }
  });

  it.each(['button', 'text input', 'text-input', 'pl-button', 'Checkboxes'])(
    'recognises "%s" as a component',
    async (name) => expect((await call('get_component', { name })).isError).toBe(false),
  );

  it('says what exists when a component does not', async () => {
    const { text, isError } = await call('get_component', { name: 'Carousel' });
    expect(isError).toBe(true);
    expect(text).toContain('TextInput');
  });

  it('returns the rules for building UI', async () => {
    const { text } = await call('get_guide', { title: 'Parley: guidelines for building UI' });
    expect(text).toContain('Never hard-code colours');
  });

  it('refuses very long input', async () => {
    const { isError } = await call('search_docs', { query: 'a'.repeat(500) }).catch(() => ({
      isError: true,
    }));
    expect(isError).toBe(true);
  });

  it('explains itself in a browser', async () => {
    const response = await handleRequest(
      new Request(ADDRESS, { headers: { accept: 'text/html' } }),
    );
    expect(await response.text()).toContain('custom connector');
  });
});

describe('search', () => {
  it.each([
    ['what properties does a button have', 'Button', 'Props'],
    ['confirm delete', 'Button', 'Destructive actions'],
    ['dropdown', 'Select'],
    ['navbar', 'Header'],
    ['site footer links', 'Footer'],
    ['typeahead', 'Combobox'],
    ['modal', 'Dialog'],
    ['spacing between things', 'Stack'],
    ['multi-column layout', 'Grid'],
    ['responsive grid of cards', 'Grid'],
    ['page width', 'Container'],
    ['how do I rebrand', 'Make Parley your own'],
    ['Does Parley have a carousel? How do I create one?', 'Design proposals'],
    ['dark background section', 'Parley: guidelines for building UI', 'Surfaces'],
  ])('"%s" finds %s', (query, name, heading) => {
    const [first] = searchDocs(query);
    expect(first.name).toBe(name);
    if (heading) expect(first.heading).toBe(heading);
  });

  it('returns nothing for words Parley never uses', () => {
    expect(searchDocs('xylophone')).toEqual([]);
  });
});

describe('decisions', () => {
  it.each([
    ['tailwind', 'Tailwind is not used'],
    ['themes', 'Three token layers, and no themes'],
    ['table on a phone', 'Table, rows of the same details to compare'],
    ['why does a button have a beak', 'The beak marks whose turn it is to speak'],
    ['typeface', 'One typeface, Geist, in two weights'],
  ])('"%s" finds %s', (query, title) => {
    expect(findDecisions(query).map((d) => d.title)).toContain(title);
  });

  it('says which still stand, before anything else', async () => {
    const stands = await call('find_decisions', { query: 'tailwind', limit: 1 });
    expect(stands.text).toMatch(/^# Tailwind is not used \(2026-12-27\)\n\n\*\*Still stands\.\*\*/);
    const { text } = await call('find_decisions', { query: 'typeface headings Bricolage' });
    expect(text).toContain(
      '**No longer true. Kept as history: do not follow it.** Replaced by "One typeface, Geist, in two weights".',
    );
  });

  it('are all listed with their status when there is no query', async () => {
    const { text } = await call('find_decisions');
    expect(text.split('\n')).toHaveLength(decisions.length);
    expect(text).toContain('- A typeface for headings (2026-12-12): No longer true.');
  });

  it('says so when nothing matches', async () => {
    expect((await call('find_decisions', { query: 'xylophone' })).text).toContain('No decision');
  });

  it('never turn up in a search of the guidance', () => {
    const titles = new Set(decisions.map((d) => d.title));
    for (const query of ['tailwind', 'themes', 'typeface for headings'])
      for (const { name } of searchDocs(query, { limit: 10 })) expect(titles.has(name)).toBe(false);
  });

  const entry = (title, status) => `## ${title} (2027-01-01)\n\n${status}- **Why:** reasons\n`;
  it.each([
    ['no status', entry('A', ''), 'must start with a status'],
    ['a status nobody knows', entry('A', '- **Status:** Maybe.\n'), 'must start with a status'],
    ['a later decision that is missing', entry('A', '- **Status:** Replaced by "B".\n'), '"B"'],
    ['no later decision', entry('A', '- **Status:** Replaced.\n'), 'must name'],
  ])('stop the build with %s', (_, markdown, message) => {
    expect(() => readDecisions(markdown)).toThrow(message);
  });
});

describe('tokens', () => {
  it('are found by purpose, in British or American spelling', () => {
    const names = findTokens('text colour').map((t) => t.name);
    expect(names).toContain('--pl-color-text-default');
    expect(findTokens('text color').map((t) => t.name)).toEqual(names);
  });

  it('never include palette colours or component tokens', () => {
    for (const t of findTokens('')) {
      expect(t.tier).not.toBe('component');
      expect(t.tier === 'primitive' && t.type === 'color').toBe(false);
    }
  });
});
