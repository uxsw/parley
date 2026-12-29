# Parley

Parley is a design system for data-led software. Its Figma library, code and documentation are kept
in step, and AI tools can read all of them.

[See the website](https://parley.johncowen.co.uk) or [open Storybook](https://parley.johncowen.co.uk/storybook/)

You don't install Parley as a package. Each project takes its own copy, rebrands it and changes what
it needs. It's still early: there are 18 components and 2 recipes, all at alpha, in light mode only.

## Start a project with it

[Make Parley your own](docs/rebranding.md) explains how to take a copy and rebrand it. Most of the
look is set in four files.

## Run it

You need [Node](https://nodejs.org) 24.

```bash
npm install
npm run storybook
```

Storybook opens at `localhost:6006`. It has every component with its guidance, and some example
pages. The Surface menu in the toolbar changes the background they sit on.

To try components together in a real page, edit `playground/src/App.tsx` and run
`npm run playground`.

## Build screens with AI

Give your AI tool [`parley.md`](parley.md), or the link to it if it can't read your files:
<https://parley.johncowen.co.uk/parley.md>. It has the rules and tokens, and every component with
its props and examples. Then ask for what you want:

> Using Parley (read parley.md), build a settings page with a switch for email notifications and a
> select for language.

Or connect your AI tool to Parley's MCP server, so it can look up what it needs:
`https://parley.johncowen.co.uk/mcp`. [Use Parley from your AI tool](docs/mcp.md) explains how.

People can also [ask Parley questions](https://parley.johncowen.co.uk/search) on the live site.

Claude Code also reads [`CLAUDE.md`](CLAUDE.md), which is about changing Parley itself.

## Skills

Claude Code can run some of Parley's regular jobs for you, such as syncing with Figma or checking
whether a component is ready. [Skills](docs/skills.md) lists them and what to type.

## Where things are

| Folder            | What's in it                                                                     |
| ----------------- | -------------------------------------------------------------------------------- |
| `tokens/`         | Every colour, size and typeface, as JSON. The source for both Figma and the code |
| `src/components/` | The components: code, styles, examples and guidance together                     |
| `src/recipes/`    | Recipes: components already arranged for part of a page, such as its header      |
| `figma/`          | How the Figma file is set up and kept in step                                    |
| `icons/`          | Which icons the components use, and the sets to draw them from                   |
| `playground/`     | An app for prototypes                                                            |
| `site/`           | The live site's search page, and its 404 page. Bring a cracker for the parrot    |
| `www/`            | Parley's website, at the main address. See `docs/site-first-slice.md`            |
| `mcp/`            | The server that lets AI tools look things up in Parley                           |
| `proposals/`      | Design ideas being tried out, not part of the system                             |
| `tests/prompts/`  | Prompts that check AI tools use Parley correctly                                 |
| `docs/`           | Design principles, how tokens work, and decisions                                |

Some files, such as `parley.md`, are generated from others. If you edit one by hand, your commit is
refused with a message saying what to change instead.

## Change something

To change a colour, size or typeface, edit `tokens/`, or change the variable in Figma and run
`/parley-figma-sync` in Claude Code. [tokens/README.md](tokens/README.md) explains both.

To change a component, follow the component pattern in [CLAUDE.md](CLAUDE.md). If it's a new design
idea, make a [proposal](docs/proposals.md) first so you can judge it in code.

Start the branch name with the type of work: `feature/`, `fix/`, `docs/` or `chore/`, such as
`fix/dialog-focus`. [CLAUDE.md](CLAUDE.md#branches-and-pull-requests) says when to use each.
You'll get a reminder when you commit if the name clearly doesn't fit the work.

Before opening a pull request, run:

```bash
npm run lint && npm run typecheck && npm run parity && npm test
```

The tests run in a browser, which you install once with `npx playwright install chromium`.

## Find out more

- [Design foundations](docs/design-foundations.md): the principles, and why Parley looks the way it does
- [Token architecture](docs/token-architecture.md): how tokens, surfaces and modes fit together
- [VoiceOver checklist](docs/voiceover-checklist.md): what to check by ear, which tests can't
- [Decisions](docs/decisions.md): what changed and why
- [Roadmap](docs/roadmap.md): what we want to build next, and why
- [How changes happen](https://www.figma.com/board/ylUnRRKSdq8b30k84W5Qkh/Parley---Design-System-Governance-Process):
  a FigJam diagram of how Parley is used, changed and published, and where the gaps are

## Licence

[MIT](LICENSE): you can use, change and share Parley, as long as you keep the licence notice.

The icons and typefaces have their own open licences: IBM Carbon icons (Apache 2.0), Lucide icons
(ISC), and Geist, IBM Plex Mono and Pacifico, which the wordmark is drawn from (SIL Open Font License).
