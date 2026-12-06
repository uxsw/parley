---
title: Icon set
component: new
status: in-review
question: Should Pilotlight name its icons by role, so each project can choose its icon set, with Lucide as the default?
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Pilotlight?node-id=11-110
author: John Cowen
opened: 2026-12-06
---

## Why

Pilotlight has no icon set. Five components draw their own icons inline (Dialog, Select, Link
and Alert's four statuses), Button's stories use three placeholders, and nothing says which
library a project should use. A brand that needs its own icons would have to edit components.

Fonts and colours already change per project through themes. Icons should work the same way:
components ask for an icon by what it means, and the project decides what it looks like.

## What changes

**An icon contract.** `contract.json` lists every icon Pilotlight's own components use, named by
meaning: `close`, `chevron-down`, `check`, `external-link` and `status-info`, `-success`,
`-warning`, `-danger`. That's 8 roles, taken from what the components draw today. A component
that needs a new icon adds a role.

**Icon sets.** A set maps every role to a drawing from one library and says how it is drawn:
`sets/lucide.json` (outline, stroke 2, 24-unit grid) and `sets/carbon.json` (filled, 32-unit
grid, with Carbon's separate 16px drawings for small icons). Lucide is the proposed default.
Carbon is here to prove a second set works: the Comparison story shows the same components drawn
from both.

**A build step.** `build-icons.js` turns each set into one SVG file holding every role, and fails
if a set is missing one, the way the token build fails on a contrast problem. Every set draws in
the text colour, so icons work on every surface and in forced-colour modes.

**An Icon component.** `<Icon name="close" />` shows a role from the project's set:

- `name`: a role from the contract (checked by TypeScript)
- `size`: `inherit` (default) follows the text around it, as in a Button; `sm` 16px, `md` 20px,
  `lg` 24px
- `label`: names an icon that means something on its own. Without it the icon is decorative and
  hidden from assistive technology.

In plain HTML it is `<span class="pl-icon" aria-hidden="true"><svg><use
href="icons.svg#pl-icon-close"/></svg></span>`, so it works without React.

**What's shared and what's per set.** Size, colour, alignment and accessibility are Pilotlight's
and the same for every set (tokens and the Icon component). Outline or filled, stroke weight,
grid and drawings belong to the set.

**Icons outside the contract.** Product teams use any icon from their set's own package (for
example `lucide-react`). Button sizes any icon it's given. Only icons Pilotlight's own components
use need a role.

## Figma

Figma doesn't need to match each project's set exactly. Designers get two things:

- **Contract icons as components.** One component per role (`Icon/close`, `Icon/status-warning`),
  drawn in Lucide, on the Icons page. Components use these through the icon swap property, as
  Button does now. The proposal page in Figma has them.
- **The whole Lucide set while designing.** Lucide's free Figma plugin inserts any of its icons,
  so a designer working on a new component can use whatever it needs.

When a new component needs an icon that isn't in the contract, it is added as a role when the
component is built: in `contract.json`, in every set and as a Figma component. A project with
another set can redraw the Figma icon components, but nothing depends on it.

## Proposed tokens

From `tokens.json`. All four are new values with no token yet:

| Token               | Value                         |
| ------------------- | ----------------------------- |
| `icon.size.inherit` | `1.25em` (Button's icon size) |
| `icon.size.sm`      | `1rem` (16px)                 |
| `icon.size.md`      | `1.25rem` (20px)              |
| `icon.size.lg`      | `1.5rem` (24px)               |

## Open questions

- **Optical size.** Carbon's icons leave more space round the edge than Lucide's, so at the same
  size they look smaller and lighter (see Sizes). Should a set be able to scale its drawings, so
  20px looks like 20px in every set?
- **Where the set is chosen.** In `pilotlight.config.json` for the whole project (simple, one
  icon file), or per theme, so one product can show two brands with different icons?
- **Loading the icon file.** One file referenced by URL (cached, but must be served from the same
  site) or inlined into the page (always works, adds to every page)?
- **The contract's size.** Just what components use today (8), or also common product icons such
  as `add`, `search` and `menu`, so product teams get them from the chosen set by name too?
- **Checkbox and radio.** Their marks are drawn in CSS, not with icons. Leave them, or make the
  checkbox tick a role?

## To promote

If this is accepted, as a new component and a change to five existing ones:

1. Add icon size tokens to the foundation (and give Button's 1.25em icon size a token), then move
   these tokens into `tokens/component/icon.json` referencing them.
2. Move the contract and sets to `/icons`, the build script to `scripts/` (building the set named
   in `pilotlight.config.json`, run by `npm run tokens` and the pre-commit hook), and the
   component to `src/components/Icon/` without the `@scope` wrapper. Export it from
   `src/index.ts`. Lucide and Carbon stay dev dependencies: projects get the built file.
3. Replace the inline icons in Dialog, Select, Link and Alert with `<Icon>`, and the placeholders
   in `src/stories/icons.tsx` with Lucide in every story.
4. Write `Icon.guidance.md` (including when an icon needs a label, and how to add a role or a
   set), stories with `play` functions, the docs page and a prompt test.
5. In Figma: move the role components from the proposal page to the Icons page in place of the
   placeholders, point Button's icon swap at them, and add the Lucide plugin to
   `figma/README.md`.
6. Delete this folder and record the decision in `docs/decisions.md`.
