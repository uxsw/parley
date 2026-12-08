---
title: Kicker
component: new
status: in-review
question: Should Pilotlight have a kicker, a small mono label above a heading or a section?
figma: Not drawn in Figma yet (made in code first, from the specimen critique)
author: John Cowen
opened: 2026-12-08
---

## Why

The specimen pages started using a small mono label in capitals above their headings:
"Settings · API keys", "Guide · Security", "Workspace · acme-prod", and "On this page" above
the Article's contents. The fourth critique (8 December 2026) picked it out as the detail that
makes the default theme feel sharper and more technical, and less like a government service. The
idea comes from newspaper kickers such as the Guardian's, set in mono rather than a bold colour.

Today it is specimen-only CSS (`.specimen-kicker` and `.specimen-sheet__label`), so teams and AI
tools can't use it, and each copy can drift.

## What changes

- A new component, `<Kicker>`, with the class `pl-kicker`.
- Mono, extra-small, regular weight, wide tracking, capitals, in the subtle text colour.
- It renders a `p` by default, or a `span` with `as="span"` inside other text.
- Above a page or section heading, put both in an `<hgroup>` so the kicker belongs to the
  heading. Screen readers read it first, as a plain paragraph.
- On its own as the label of a small region, such as a table of contents, give the region
  `aria-labelledby` pointing at the kicker.
- Several parts are separated with a middle dot and spaces: "Settings · API keys".
- One per heading, and not on every heading: page headings and a few section labels.

Compare a heading with and without one in the **Comparison** story below.

## Proposed tokens

From `tokens.json`. No new values: each references an existing foundation or semantic token.

| Token                   | Value                   |
| ----------------------- | ----------------------- |
| `kicker.font-family`    | `{font-family.mono}`    |
| `kicker.font-size`      | `{font-size.xs}`        |
| `kicker.font-weight`    | `{font-weight.regular}` |
| `kicker.letter-spacing` | `{letter-spacing.wide}` |
| `kicker.line-height`    | `{line-height.tight}`   |
| `kicker.color`          | `{color.text.subtle}`   |

## Open questions

- **The name.** Kicker (newspapers), eyebrow (most design systems) or overline (Material)?
  Kicker is the shortest and matches the Guardian influence; eyebrow is what most people
  searching a design system will type.
- **Capitals.** Capitals and tracking make it read as a label, not a sentence. They are harder
  to read in long labels, so keep kickers to a few words. Is that enough of a rule?
- **A signature colour.** Should one kicker per page be allowed in ember, as the "one signature
  mark" the theme brief asks for? That would be a `tone` prop, decided with the ember work rather
  than here.
- **A component or a class.** It is a single styled paragraph. A class alone (`pl-kicker`) would
  be enough for HTML; the React component is there for parity with everything else.
- **Breadcrumbs.** "Settings · API keys" looks like a breadcrumb but isn't a link. Where people
  need to go back up, use breadcrumbs instead of a kicker.

## To promote

If this is accepted, as a new component:

1. Move `tokens.json` to `tokens/component/kicker.json` and run `npm run tokens`. Add a contrast
   pair for `kicker.color` on `color.background.default` and `color.background.raised` in
   `scripts/build-tokens.js`.
2. Create `src/components/Kicker/` with `_kicker.scss` (without the `@scope` wrapper, in
   `pl.components`), `Kicker.tsx`, stories, `Kicker.guidance.md` and `Kicker.mdx`. `@use` the
   CSS in `src/styles/pilotlight.scss` and export the component from `src/index.ts`.
3. Draw the Figma component bound to `kicker/*` and put its URL in the guidance.
4. Add a prompt test with a page heading and its kicker.
5. Replace `.specimen-kicker` and `.specimen-sheet__label` in the specimens with `<Kicker>`.
6. Delete this folder, run `npm run ai-docs`, and record the decision in `docs/decisions.md`.
