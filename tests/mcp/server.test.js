import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { handleRequest } from '../../mcp/server.js';
import { components, recipes, findTokens, searchDocs } from '../../mcp/search.js';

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
