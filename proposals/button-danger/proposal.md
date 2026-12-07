---
title: Button danger variant
component: Button
status: in-review
question: Should Button have a danger variant for the button that confirms a destructive action?
figma: Not drawn in Figma yet (made in code first, from the specimen critique)
author: John Cowen
opened: 2026-12-07
---

## Why

The specimen critique (7 December 2026) found that the button confirming a destructive action,
such as "Withdraw" in a dialog, looks exactly like the happy path: an ink primary. Only the words
tell it apart. That is an error-prevention problem, and it is worse now that primary is ink and
reads as "the obvious next step".

## What changes

- A `danger` value for Button's `variant` prop. The HTML class is `pl-button--danger`.
- A solid red fill with a contrasting label, a step lighter on hover, like the ink primary.
- Disabled looks like every other disabled button.
- For confirming a destructive action, usually in a dialog that has already explained what will
  happen. Not for the button that opens that dialog: that stays tertiary or secondary, so a table
  doesn't fill up with red.

Compare it with today's confirm in the **Comparison** story below.

## Proposed tokens

From `tokens.json`. No new values: each one borrows an existing semantic colour for now.

| Token                    | Value                         | On promotion                           |
| ------------------------ | ----------------------------- | -------------------------------------- |
| `button.bg.danger`       | `{color.text.error}`          | `color.action.danger.background`       |
| `button.bg.danger-hover` | `{color.border.error}`        | `color.action.danger.background-hover` |
| `button.fg.danger`       | `{color.action.primary.text}` | `color.action.danger.text`             |
| `button.border.danger`   | `{color.text.error}`          | `color.action.danger.background`       |

On the default surface that is red 700 with a white label, red 600 on hover.

## Open questions

- **Fill or outline?** A solid fill is the clearest warning. A red outline (secondary weight)
  would be quieter, and closer to "ember only for the signature" in spirit. Is a solid red ever
  too loud for this brief?
- **Does red now compete with ember?** Ember is the signature; red is danger and errors only.
  They are different hues, but check them side by side on a screen that has both.
- **Brand surface.** There the borrowed error colour is a pale red with a dark label. Is a
  destructive action ever placed on the brand surface, or should the guidance rule it out?
- **A danger tertiary?** Some teams want red text links for "Delete" in tables. This proposal
  says no: the trigger stays neutral, the confirm is red.

## To promote

If this is accepted, as a new variant on Button:

1. Add `color.action.danger.{background, background-hover, text}` to every
   `tokens/semantic/surface-*.json`, then add `bg.danger`, `bg.danger-hover`, `fg.danger` and
   `border.danger` to `tokens/component/button.json`, referencing them.
2. Add contrast pairs for the danger label and boundary in `scripts/build-tokens.js`.
3. Add `'danger'` to the `variant` prop in `src/components/Button/Button.tsx`.
4. Move the CSS into `_button.scss` as `.pl-button--danger`, without the `@scope` wrapper or the
   `:not(:disabled)` guard (the core disabled rule wins there).
5. Add a Danger story, a "Destructive actions" section in `Button.guidance.md`, the variant in
   the Figma component, and a prompt test. Use it in the Dashboard specimen's dialog.
6. Delete this folder and record the decision in `docs/decisions.md`.
