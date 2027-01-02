# Use Parley from your AI tool

Parley has an MCP server: an address your AI tool can ask for components, props, tokens and
guidance. MCP (Model Context Protocol) is the standard that AI tools use to look things up elsewhere.

The address is `https://parley.johncowen.co.uk/mcp`. It only reads, needs no sign-in, and returns
nothing that isn't already public.

## Connect

- **Claude:** add a custom connector in the Connectors settings and paste the address. Choose no sign-in.
- **Claude Code:** `claude mcp add --transport http parley https://parley.johncowen.co.uk/mcp`
- **Cursor and others:** add the address as a remote MCP server.

Then ask in your own words, such as "What props does Parley's Button have?" or "Using Parley, build
a settings page with a switch for email notifications".

If your tool doesn't support MCP, give it `parley.md` instead: it has the same building guidance in one file.

## What it can look up

| Tool | What it returns |
| --- | --- |
| `list_components` | Every [recipe](recipes.md) and component, and what it's for |
| `get_component` | One recipe or component: props, guidance, accessibility, examples and tokens |
| `get_guide` | A whole guide, including the rules for building UI |
| `find_tokens` | Tokens by purpose, such as "text colour", with their values |
| `search_docs` | The best matching sections for a few keywords |
| `find_decisions` | Why Parley works the way it does: [decisions](decisions.md) with their reasons, and whether each still stands |

## How it works

1. `npm run ai-docs` writes `src/generated/docs.json` from the same sources as `parley.md`, plus the
   guides listed in `scripts/build-ai-docs.js` and the decisions log.
2. `mcp/search.js` looks things up in that file and in the tokens. It matches keywords, with a short
   list of synonyms such as "modal" for dialog. It knows nothing about MCP, so other things can use it.
3. `mcp/server.js` offers those lookups as MCP tools. The search page uses the same search
   ([docs/search.md](search.md)).
4. `api/mcp.js` runs the server on Vercel, and `vercel.json` gives it the address `/mcp`.

It's published with Storybook and the search page, so they always match. The proposals themselves and the outline are left out,
because they describe what was considered rather than what is true now.

The decisions log has some old thinking in it too, so it has a lookup of its own. Every entry has a status: it stands, a later
decision changed it, or a later decision replaced it. The lookup gives that first. `search_docs` and the search page leave the
log out, so they only answer with what is true now.

## Change it

- **What it says:** edit the guidance, props or tokens, then run `npm run ai-docs`. Each `##` section
  can be returned on its own, so write it to make sense without the ones around it.
- **A search that misses:** add a synonym in `mcp/search.js` and an example in `tests/mcp/`.
- **Try it on your computer:** `npm run api`, then connect to `http://localhost:3333/mcp`.
- **Test it:** `npx vitest run --project mcp`.
