---
title: Combobox
component: new
status: exploring
question: How should people choose one option from a list that is too long to scan?
figma: Not drawn in Figma yet (explored in code first)
author: John Cowen
opened: 2026-12-20
---

## Why

Select suits lists people can scan, up to about 15 options. Its guidance already sends longer lists, such
as every country, to a searchable combobox that doesn't exist.

## What changes

A new component that looks like the refreshed Select, with a search icon and a field you type in.

- Typing filters the list. Capitals and accents don't matter, and names that start with the search
  come first. The matching letters are semibold.
- The first match is highlighted, so people can type and press Enter.
- Leaving the field keeps what was typed if it names an option. An empty field clears the choice.
  Anything else goes back to the last choice, so the field never holds something that isn't an option.
- When nothing matches, the list says so.
- Icons, second lines and groups work as they do in Select.

It is a separate component, not a `searchable` prop on Select: it is a text field, so the keyboard, the
on-screen keyboard and screen readers all treat it differently.

## Keyboard and screen readers

- Down and Up open the list and move through it, from the end back to the start. Enter chooses. Escape
  closes the list and restores the last choice. Tab leaves.
- It follows the WAI-ARIA editable combobox pattern. Focus stays in the field, and the number of matches
  is announced.

## Proposed tokens

From `tokens.json`. No new values. The field and list use the refreshed Select's tokens.

## Open questions

- **Name.** Combobox is the technical term. Would "Search select" be easier to find?
- **Loading options from a server.** Not covered. It needs loading and error states in the list.
- **Choosing more than one.** Not covered. It would be a different component.
- **Plain HTML.** There is no native equivalent that can be styled. `<datalist>` is the closest.
- **Screen reader testing.** Automated checks pass, but custom comboboxes vary between screen readers.
  Test with VoiceOver and NVDA before promoting.

## To promote

1. Decide Select refresh first: this uses its field, eye and list.
2. Move the shared list styles to one place that Select, Combobox and a future Menu can use.
3. Build it through the full component pattern, with `tokens/component/combobox.json`. Add a `search`
   role to `icons/contract.json` and draw it in every set.
4. Add keyboard tests for every key above, and prompt tests for choosing between RadioGroup, Select
   and Combobox.
5. Delete this folder and record the decision in `docs/decisions.md`.
