# Pilotlight — design system outline

Dec 3, 2026 · @John

## Purpose and scope

Pilotlight is a personal project to build a best-practice, AI-enabled design system where design, code and documentation stay in step and keep each other honest. It starts on pilotlight.johncowen.co.uk and could become a Sparck starting point if it earns buy-in.

- **Who it's for:** Sparck teams doing 0→1 work (alpha, prototypes, concepts) on projects that don't use the GDS or NHS design systems.
- **How it's used:** each team takes its own copy, rebrands it and adapts it. It's a starting point, not a centrally maintained product.
- **What it shows:** designers prompting UI into code or Figma, with the output reliably following the system's components, tokens and guidance.

## Decisions so far

Ten decisions are agreed. Each can be refined as we work through its workstream.

| # | Area | Decision |
| --- | --- | --- |
| 1 | CSS architecture | Sass compiled to one CSS file. BEM classes prefixed `pl-`, organised in cascade layers. React components are thin wrappers that apply these classes, with Radix for behaviour. No CSS Modules, no Tailwind. |
| 2 | Tokens | Code first: W3C-format JSON in the repo (primitive → semantic → component). Style Dictionary builds CSS variables and Sass. A generated file per theme brings them into Figma variables through Tokens Studio's free plan (revised Dec 2026: two-way sync and modes need paid Figma and Tokens Studio plans). |
| 3 | Figma | Start in John's personal Figma account (free plan). One theme per Figma file; the default surface and UI type scale only. Show parity through identical names and Storybook links. Add Code Connect when it moves to a company org. |
| 4 | Theming | One reference brand with nested surfaces (`data-surface`). Light mode only to start; dark mode later as a separate setting. |
| 5 | Distribution | Teams take a clean copy from a GitHub template repo, with a light "edit these files to rebrand" guide. |
| 6 | First components | Foundations first, then 12 components: Button, Link, Text input, Textarea, Card, Alert (plain HTML) and Checkbox, Radio group, Switch, Select, Tabs, Dialog (Radix). |
| 7 | Documentation | Storybook is the docs to start with. One guidance file per component feeds Storybook, Figma descriptions and AI guidelines. |
| 8 | AI | AI uses the system from day one through guidelines and metadata. Audits and a prompt test set grow alongside to prove it works. |
| 9 | Repo | One repo holding the library, Storybook and a prototype playground app. Hosted on GitHub, deployed to Vercel. |
| 10 | Accessibility | WCAG 2.2 AA minimum. Stylistically neutral, not modelled on GOV.UK or NHS patterns. |

## Workstreams

Eight workstreams cover the project. Each gets its own deeper dive when we reach it.

1. **Repo and tooling.** Set up the GitHub repo, the Sass build, React with Vite, Storybook and Vercel deploys to the subdomain.
   - Decide the folder structure for tokens, styles, components, docs and the playground.
   - Add linting early (Stylelint to catch hard-coded values).
2. **Tokens and foundations.** Write the JSON token tiers and build them with Style Dictionary.
   - Foundations: colour, type scale, spacing, radius, focus styles, a Stack layout primitive.
   - Surfaces: semantic tokens redefined per `data-surface`, with contrast checks at build time.
3. **Components.** Build the first 12 to one repeatable pattern: BEM CSS, a React wrapper, stories, a guidance file.
   - Plain HTML components first to set the pattern, then the Radix ones.
4. **Figma library.** Import variables with Tokens Studio's free plan from a generated file, one theme per Figma file (`figma/README.md`), then build matching Figma components from Storybook.
   - Identical component and property names in both. Each component links to its Storybook page.
   - Token values flow from code to Figma; changes tried in Figma come back through a pull request. Other design changes come back
     as proposals in Storybook, and a person decides what happens to them (`docs/proposals.md`).
5. **Documentation.** One structured guidance file per component (purpose, when to use, when not to, accessibility).
   - It feeds Storybook MDX now, plus Figma descriptions and AI guidelines. A user-guide site comes later.
6. **AI layer.** A root guidelines file (`pilotlight.md`) plus component metadata that Claude Code, Cursor and Figma Make can read.
   - Possibly an MCP server for the system later.
7. **Audits and feedback loop.** Automated checks that the three pillars agree.
   - A prompt test set run against code and Figma: correct components and tokens used, no hard-coded values, accessibility passes, docs follow the template.
   - Parity checks: every component has stories, docs and a matching Figma component.
8. **Playground and rebranding.** A prototype app where components are tested together and the prompt tests produce real screens.
   - A "rebrand in two files" guide for teams taking a copy.

## Suggested order of work

Work in five phases, getting one component through the whole loop before scaling to twelve.

1. **Set up.** Repo, build, Storybook and Vercel deploy to the subdomain, with an empty playground.
2. **Foundations.** Token tiers, surfaces, type, spacing and focus styles, with Tokens Studio syncing to Figma.
3. **One component end to end.** Take Button through everything: CSS, React, stories, guidance file, Figma component, AI guidelines, and a first prompt test. This sets the pattern for the rest.
4. **The other eleven.** Plain HTML components first, then Radix. Each follows the Button pattern, and they come together in the playground.
5. **Close the loop.** Grow the prompt test set and parity checks, write the rebrand guide, and decide on the user-guide site.

## Parked and open questions

- **Stricter fork contract:** explore it as a learning thread, i.e. how strictly to separate brand values from structure so copies can pull updates.
- **Dark mode:** a separate setting layered on top of surfaces, added after light mode is solid.
- **User-guide site:** 11ty or Astro, decided when there's enough content. Astro can render the React components and plain HTML side by side.
- **Plain HTML and 11ty use:** the shared CSS already supports it. Still to decide how to provide behaviour for the Radix components without React (native elements such as `<dialog>` and `popover`, plus a small JS file).
- **Code Connect:** added once the Figma library moves to a Sparck or CGI org on a plan that supports it.
- **Subtle link variant:** kept. It matches a normal link in the default theme, where links already
  use the text colour, but differs in projects that give links a colour. Revisit now that the
  civic theme, which had coloured links, is gone.
- **Domain:** pilotlight.johncowen.co.uk for now. Move to a dedicated domain (e.g. pilotlight.dev) with a redirect if Sparck adopts it.
