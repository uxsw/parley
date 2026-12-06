---
title: Lucide icon set
component: new
status: in-review
question: Should Pilotlight use Lucide as its icon set, through a new Icon component?
figma: Not in Figma yet. If accepted, the icons Pilotlight uses are copied in from Lucide's community file.
author: John Cowen
opened: 2026-12-06
---

## Why

Pilotlight has no icon set. Button accepts any icon, and the stories use three placeholder icons
drawn by hand. Without a decision, every project picks its own set, so icons look different
from product to product and AI tools guess which library to import.

Lucide is proposed because:

- it matches the placeholders' style (a 24px grid, 2px rounded strokes), so Pilotlight's look
  doesn't change
- it is free under the ISC licence, which allows any project to use it
- it is large (over a thousand icons) and actively maintained
- it has a React package (`lucide-react`) and a Figma community file, so code and Figma can use
  the same icons

IBM's Carbon icons are the main alternative. They were drawn alongside IBM Plex, but they have a
more technical, corporate feel and tie Pilotlight closer to IBM's identity.

## What changes

- Lucide becomes the icon set. Projects install `lucide-react` and import the icons they need.
- A new `<Icon>` component (class `pl-icon`) shows one Lucide icon:
  - `icon`: the Lucide icon, such as `Plus`
  - `size`: `inherit` (default) follows the text around it, as in a Button; `sm` 16px, `md`
    20px, `lg` 24px
  - `label`: names an icon that means something on its own. Without it the icon is decorative
    and hidden from assistive technology.
- Icons take the colour of the text around them, so they work on every surface and in
  forced-colour modes.
- Button doesn't change: `iconStart={<Icon icon={Plus} />}`.

## Proposed tokens

From `tokens.json`. All five are new values with no token yet:

| Token               | Value                         |
| ------------------- | ----------------------------- |
| `icon.size.inherit` | `1.25em` (Button's icon size) |
| `icon.size.sm`      | `1rem` (16px)                 |
| `icon.size.md`      | `1.25rem` (20px)              |
| `icon.size.lg`      | `1.5rem` (24px)               |
| `icon.stroke-width` | `2`, in Lucide's 24-unit grid |

## Open questions

- **Is an Icon component needed?** Button already sizes any SVG it's given, so `<Plus />` works
  without one. Icon adds fixed sizes, the label rule and one place to change the stroke. Is that
  worth a component?
- **Stroke at small sizes.** Lucide's stroke scales with the icon: 2px at 24px, 1.33px at 16px.
  Keep that, or hold it at a fixed width (Lucide's `absoluteStrokeWidth`) so small icons look
  heavier?
- **How projects get Lucide.** A peer dependency they install themselves (smaller, any version),
  or re-exported from Pilotlight (one import, but Pilotlight picks the version)?
- **Figma on the free plan.** Lucide's community file can't be linked as a library without a
  paid plan, so icons would be copied into each project's Figma file. Copy the ones Pilotlight's
  components use, or more?
- **Carbon instead?** Is a closer match to IBM Plex worth the more corporate look?

## To promote

If this is accepted, as a new component:

1. Add icon size tokens to the foundation (and give Button's 1.25em icon size a token), then move
   these tokens into `tokens/component/icon.json` referencing them.
2. Move `Icon.tsx` and the CSS into `src/components/Icon/` without the `@scope` wrapper, export
   it from `src/index.ts`, and make `lucide-react` a peer dependency.
3. Replace the placeholder icons in `src/stories/icons.tsx` with Lucide in every story.
4. Write `Icon.guidance.md` (including when an icon needs a label), stories with `play`
   functions, the docs page and a prompt test.
5. In Figma: copy the Lucide icons in use onto the Icons page in place of the placeholders, and
   build an Icon component with `size` and the icon as a swap.
6. Delete this folder and record the decision in `docs/decisions.md`.
