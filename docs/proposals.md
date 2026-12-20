# Design proposals

How a design idea, usually explored in Figma, gets built in code and judged before it can change
Parley. A token value tried in Figma comes back as a change to `/tokens`. Everything else
(a new variant, state, part or component) comes back as a proposal, and a person decides.

**Nothing is promoted automatically.** A proposal shows an idea working for real. The decision,
and the work to bring it into the system, are deliberate steps.

## What a proposal is

A folder in `proposals/<slug>/`, shown in Storybook under **Proposals**, that asks one question:

> Should Button show that its action is in progress, and if so, how?

A proposal is also how you create something Parley doesn't have yet, such as a carousel.

It sits apart from the system:

- not exported from `src/index.ts`, not compiled into `dist/parley.css`, not in
  `parley.md`, so no team or AI tool builds with an undecided idea
- its CSS is wrapped in `@scope ([data-proposal='<slug>'])` and its stories render inside that
  attribute, so it can never restyle the real component elsewhere in Storybook
- nothing in `src/` or `playground/` may import from `proposals/` (`npm run parity` checks)

## The four outcomes

| Outcome           | What happens                                                                   |
| ----------------- | ------------------------------------------------------------------------------ |
| **Replace**       | The proposal becomes the component.                                            |
| **Variant**       | It is added to the component as a new variant, size or state.                  |
| **New component** | It becomes a component of its own, built through the full component pattern.   |
| **Reject**        | It is deleted.                                                                 |

## The files

| File                         | What it holds                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `proposal.md`                | Frontmatter and the write-up (see below).                                     |
| `<Name>.tsx`                 | The component. To change an existing one, start from a copy and mark changes `Proposed`. |
| `_<slug>.scss`               | The CSS, in `@layer pl.proposals` and `@scope ([data-proposal='<slug>'])`.    |
| `tokens.json`                | Any values the system doesn't have yet (optional).                            |
| `_tokens.scss`               | Generated from `tokens.json` by `npm run tokens`. Never edit.                 |
| `<Name>.stories.tsx`         | Tagged `'proposal'`, with `proposalDecorator('<slug>')`, and a Comparison story. |
| `<Name>.mdx`                 | The docs page: `<ProposalHeader>`, the comparison, then `proposal.md`.        |

`proposal.md` frontmatter: `title`, `component` (the one it changes, or `new`), `status`
(`exploring` or `in-review`), `question`, `figma` (a link, or why there isn't one), `author`,
`opened`. Sections: **Why**, **What changes**, **Proposed tokens** (if any), **Open questions**
and **To promote** (the steps to bring it into the system if accepted).

`proposals/button-loading/` is a worked example.

## How strict proposals are

Strict enough that promoting one is mostly moving files, loose enough to make one quickly.

- **Same conventions as components.** Prefixed BEM class names, private `--_<component>-`
  properties, no inline styles. Stylelint checks proposals like components.
- **Existing tokens wherever they fit.** The CSS may `@use` the component's own token module
  (`../../src/components/Button/button-tokens`) as well as its proposed tokens.
- **New values go in `tokens.json`, and only there.** Name them as they would be named if
  promoted (`button.spinner.size`). They may reference foundation, semantic or component tokens,
  or hold a raw value. `npm run tokens` lists each raw value as a new value that needs a token
  before promotion, so the proposal shows what it would add to the system. It refuses palette
  colours and unknown references.

`tokens.json` sits outside `/tokens`, so proposed tokens never reach the Figma token files.

## Tests

Proposal stories are tagged `'proposal'`, which keeps them out of `npm test`.
`npm run test:proposals` runs them on every theme and surface, with the same accessibility checks.
CI runs them too, but as a report only: a failing proposal never blocks a merge. "This design
fails contrast on the brand surface" is something to know when deciding, not a build error.

## The process

1. **Explore** in Figma, on a branch of the library file or on a Proposals page. Either works,
   as long as the Figma frame and the proposal link to each other.
2. **Build the proposal** with `status: exploring`. Claude can read the Figma frame through the
   Figma MCP server and draft it; review it like any other change.
3. **Mark it `in-review`** when it is ready for a decision. The Storybook page has the
   question, the comparison and the open questions in one place.
4. **Decide.** One of the four outcomes.
5. **Close it in one pull request:**
   - accepted: follow its To promote steps, through the full component pattern in `CLAUDE.md`
     (tokens, CSS, React, stories, guidance, Figma, prompt test), then delete the folder
   - rejected: delete the folder
   - either way, add an entry to `docs/decisions.md`

Proposals don't have accepted or rejected statuses: a decided proposal leaves the folder. Parity
fails on any other status, so decided ideas don't pile up.
