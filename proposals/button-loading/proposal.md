---
title: Button loading state
component: Button
status: in-review
question: Should Button show that its action is in progress, and if so, how?
figma: Not drawn in Figma yet (example proposal, made in code first)
author: John Cowen
opened: 2026-12-06
---

## Why

Saving, submitting and deleting often take a second or two. Today teams either disable the
button and change its label ("Saving…"), which drops keyboard focus and greys the button out as
if something were wrong, or they show nothing and people press again.

## What changes

- A `loading` prop on `<Button>` (buttons only, not links). The HTML class is
  `pl-button--loading`.
- While loading, a spinner takes the place of the start icon, so the label doesn't move.
- The button keeps its variant's colours (it is busy, not unavailable) and shows a progress
  cursor.
- It stays focusable, has `aria-disabled="true"` and ignores presses, so a form can't be
  submitted twice.
- The spinner turns once every 800ms, or every 2.4s with reduced motion. It slows down rather
  than stopping, because a still spinner says nothing.

Compare it with the current pattern in the **Comparison** story below.

## Proposed tokens

From `tokens.json`. Three are new values with no token yet:

| Token                             | Value                                   |
| --------------------------------- | --------------------------------------- |
| `button.spinner.size`             | `1.25em` (new value, matches icon size) |
| `button.spinner.stroke-width`     | `{border-width.thick}`                  |
| `button.spinner.duration`         | `800ms` (new value)                     |
| `button.spinner.duration-reduced` | `2400ms` (new value)                    |

## Open questions

- **Motion tokens.** Pilotlight has none. Accepting this means adding a small `duration` scale
  first, not a one-off value for Button.
- **Announcing progress.** The button's accessible name doesn't change, so screen reader users
  hear nothing when loading starts. Should the guidance require a status message (such as an
  Alert) when the action finishes, or should Button announce "Loading" itself?
- **Icon-only buttons.** The spinner replaces the icon completely. Is that clear enough on a
  round icon button?

## To promote

If this is accepted, as a new state on Button:

1. Add motion tokens (`duration.*`) to the foundation, and an icon size token, then move these
   tokens into `tokens/component/button.json` referencing them.
2. Move the `loading` prop and spinner into `src/components/Button/Button.tsx`.
3. Move the CSS into `_button.scss` without the `@scope` wrapper, and change the disabled rule
   to `:not(.pl-button--loading)` instead of resetting the colours.
4. Add a Loading story with a `play` function, a "Loading" section in `Button.guidance.md`, the
   state in the Figma component, and a prompt test.
5. Delete this folder and record the decision in `docs/decisions.md`.
