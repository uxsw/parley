// Parley's MCP server: lets AI tools look things up in the design system instead of reading all of
// parley.md. Read-only, and everything it returns is already public. See docs/mcp.md.

import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';
import {
  componentTokens,
  components,
  decisions,
  findComponent,
  findDecisions,
  findGuide,
  findTokens,
  guides,
  recipes,
  searchDocs,
  storybookUrl,
} from './search.js';

const INSTRUCTIONS = `Parley is a design system. Before building UI with it, read the guide "${guides[0].title}" \
with get_guide, then call list_components. Look for a recipe first (${recipes.map((r) => r.name).join(', ')}): \
recipes are components already arranged for part of a page. Call get_component for each recipe or component \
you use. Use only the recipes, components, props, \
classes and tokens these tools return: never invent any. If Parley has nothing suitable, say so. To learn why Parley works the way it does, or before \
suggesting a change to it, use find_decisions. Follow the guidance if a decision disagrees with it.`;

const text = (value) => ({ content: [{ type: 'text', text: value }] });
const error = (value) => ({ ...text(value), isError: true });
const code = (lang, value) => `\`\`\`${lang}\n${value}\n\`\`\``;
const sections = (list) => list.map((s) => `## ${s.heading}\n\n${s.body}`).join('\n\n');

// Surface colours differ by surface; everything else has one value.
const tokenValue = (t) =>
  t.values
    ? Object.entries(t.values)
        .map(([surface, value]) => `${surface} ${value}`)
        .join(', ')
    : typeof t.value === 'string' || typeof t.value === 'number'
      ? String(t.value)
      : JSON.stringify(t.value);
const tokenLine = (t) =>
  `- \`${t.name}\`: ${tokenValue(t)}${t.description ? `. ${t.description}` : ''}`;

const listing = (list) => list.map((c) => `- ${c.name} (${c.status}): ${c.summary}`).join('\n');

const STATUS = {
  stands: 'Still stands.',
  changed: 'Partly out of date.',
  replaced: 'No longer true. Kept as history: do not follow it.',
};
const describeDecision = ({ title, date, status, note, body }) =>
  `# ${title} (${date})\n\n**${STATUS[status]}** ${note.replace(/^Stands\.\s*/, '')}`.trim() +
  `\n\n${body}`;

function describeComponent(c) {
  const url = storybookUrl(c);
  const tokens = componentTokens(c);
  return [
    `# ${c.name}`,
    c.summary,
    [
      `- Status: ${c.status}`,
      `- React: \`<${c.react}>\``,
      `- CSS class: \`${c.css}\``,
      url && `- Storybook: ${url}`,
      c.figma && `- Figma: ${c.figma}`,
    ]
      .filter(Boolean)
      .join('\n'),
    `## Props\n\n${code('ts', c.props)}`,
    c.native &&
      "Also accepts the native element's attributes (`className`, `onClick`, `aria-*` and so on).",
    sections(c.sections),
    tokens.length &&
      `## Tokens\n\nThe component already uses these. They are for reference: don't set them when building a page.\n\n${tokens
        .map((t) => `- \`${t.name}\` → \`${t.reference}\``)
        .join('\n')}`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

const query = (description) => z.string().trim().max(200).describe(description);
const readOnly = { readOnlyHint: true, openWorldHint: false };

const handler = createMcpHandler(
  (server) => {
    server.registerTool(
      'list_components',
      {
        title: 'List recipes and components',
        description:
          'Lists every Parley recipe and component with what it is for. Recipes are components already arranged for part of a page, so look there first.',
        annotations: readOnly,
      },
      () => text(`## Recipes\n\n${listing(recipes)}\n\n## Components\n\n${listing(components)}`),
    );

    server.registerTool(
      'get_component',
      {
        title: 'Get a recipe or component',
        description:
          'Everything about one Parley recipe or component: props, when to use it, accessibility, code examples and tokens.',
        inputSchema: z.object({ name: query('Its name, such as Header, Button or TextInput') }),
        annotations: readOnly,
      },
      ({ name }) => {
        const component = findComponent(name);
        if (component) return text(describeComponent(component));
        const names = (list) => list.map((c) => c.name).join(', ');
        return error(
          `Parley has no component called "${name}". Components: ${names(components)}. Recipes: ${names(recipes)}. Try search_docs if you're looking for something similar.`,
        );
      },
    );

    server.registerTool(
      'get_guide',
      {
        title: 'Get a guide',
        description: `Returns a whole guide. Read "${guides[0].title}" before building UI. The others are about changing or rebranding Parley itself.`,
        inputSchema: z.object({ title: z.enum(guides.map((g) => g.title)) }),
        annotations: readOnly,
      },
      ({ title }) => {
        const guide = findGuide(title);
        return text(`# ${guide.title}\n\n${sections(guide.sections)}`);
      },
    );

    server.registerTool(
      'find_tokens',
      {
        title: 'Find tokens',
        description:
          "Finds Parley's design tokens (colour, space, type, radius, motion) with their values, by words in their name or purpose.",
        inputSchema: z.object({
          query: query('Words such as "text colour", "space" or "danger background"'),
        }),
        annotations: readOnly,
      },
      ({ query }) => {
        const found = findTokens(query);
        return text(
          found.length
            ? found.map(tokenLine).join('\n')
            : `No token matches "${query}". Try one word, such as colour, space, radius or font.`,
        );
      },
    );

    server.registerTool(
      'search_docs',
      {
        title: 'Search the docs',
        description:
          "Searches Parley's component guidance and guides by keyword and returns the best matching sections. Use it for questions that aren't about one known component.",
        inputSchema: z.object({
          query: query('A few keywords, such as "confirm delete" or "form errors"'),
          limit: z.number().int().min(1).max(10).default(5),
        }),
        annotations: readOnly,
      },
      ({ query, limit }) => {
        const found = searchDocs(query, { limit });
        return text(
          found.length
            ? found
                .map(
                  (r) =>
                    `# ${r.name}: ${r.heading}${r.audience === 'changing' ? ' (about changing Parley itself)' : ''}\n\n${r.heading === 'Props' ? code('ts', r.body) : r.body}`,
                )
                .join('\n\n---\n\n')
            : `Nothing matches "${query}". Try other words, or list_components.`,
        );
      },
    );

    server.registerTool(
      'find_decisions',
      {
        title: 'Find decisions',
        description:
          'Finds decisions about Parley with the reasons for them, including ideas that were turned down. Each says whether it still stands. Leave the query out to list them all. To find out how to use something, use get_component or search_docs instead.',
        inputSchema: z.object({
          query: query('A few keywords, such as "tailwind" or "table phone"').optional(),
          limit: z.number().int().min(1).max(5).default(3),
        }),
        annotations: readOnly,
      },
      ({ query, limit }) => {
        if (!query)
          return text(
            decisions.map((d) => `- ${d.title} (${d.date}): ${STATUS[d.status]}`).join('\n'),
          );
        const found = findDecisions(query, { limit });
        return text(
          found.length
            ? found.map(describeDecision).join('\n\n---\n\n')
            : `No decision matches "${query}". Try other words, or leave the query out to list them all.`,
        );
      },
    );
  },
  { serverInfo: { name: 'parley', version: '0.1.0' }, instructions: INSTRUCTIONS },
);

/** Answers MCP clients, and tells anyone who opens the address in a browser what it's for. */
export function handleRequest(request) {
  if (request.method === 'GET' && request.headers.get('accept')?.includes('text/html')) {
    return new Response(
      `This is Parley's MCP server. It's for AI tools, so there's nothing to see here.\n\n` +
        `To use it, add this page's address to your AI tool as a custom connector (Claude) or a remote MCP server (Cursor and others).\n`,
      { headers: { 'content-type': 'text/plain; charset=utf-8' } },
    );
  }
  return handler(request);
}
