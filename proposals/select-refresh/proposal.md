---
title: Select refresh
component: Select
status: exploring
question: What should make a select recognisable as a select, rather than a text input or a button?
figma: Not drawn in Figma yet (explored in code first)
author: John Cowen
opened: 2026-12-20
---

## Why

Today's Select looks the same as a text input with a chevron added. John wants it to be distinct,
roomier and better crafted, starting from the [02UI select](https://02ui.com/components/select/):
a filled field with no outline.

## What changes

- **The eye.** The arrow sits in a round disc, from the Parley mark. When the list opens it blinks: a lid
  comes down over the disc, and lifts to show it in petrol with the arrow turned over. It blinks again on
  close. With reduced motion, the arrow and colour change at once. An earlier version squeezed the whole
  disc shut, which looked like a coin turning over.
- A petrol tint replaces the outline. An outline returns only for errors.
- The default height is 44px, not 36px. Other form fields will follow, one component at a time (see the
  [roadmap](../../docs/roadmap.md)).
- All four corners are 8px, and nothing changes shape on focus. There is no beak, on the field or the list.
- Options can have an icon, which also shows in the closed field, and a second line, which doesn't.
- Options can be grouped, with a hairline and a small mono label.
- One highlight slides between options as you move through them.
- A long list shows an arrow when there is more to scroll to. Today's list gives no sign.
- Disabled loses its colour and its disc.
- The open list has a name for screen readers. Today's list has none.

## Directions not taken

Chosen by John on 20 December 2026, from three working directions:

- **Plain:** a stone fill and a bare arrow, with the list opening over the field, as 02UI does. Stone is
  also the colour of a disabled control, and the list covered the field.
- **Seam:** a petrol tint split in two, with the arrow in its own block, like an alert's icon.

## Plain HTML

A native `<select>` gets the same field, eye, blink and list, with no JavaScript.

- Chrome, Edge and Safari 27 can style the open list (`appearance: base-select`). Firefox shows its own.
- Phones and tablets keep their own picker, which is easier to use by touch.
- In a browser that shows its own list, an option's two lines run together. Put a visually hidden full
  stop between them.
- A group needs both a `label`, for browsers with their own list, and a `<legend>`, for Parley's.
- The highlight doesn't slide between options.

## Proposed tokens

From `tokens.json`. Two are new values: `select.list.max-height` (22rem, about eight options) and
`select.eye.blink` (480ms, longer than any duration Parley has, so the blink can be seen). The rest
point at tokens Parley has already.

## Open questions

- **Is 8px the right corner?** Button is 4px.
- **Is the fill enough to find the field?** The tint is faint against the page (about 1.1:1). WCAG
  doesn't require an edge when the text and arrow identify the control, and both pass. A stronger
  edge would help people with low vision.
- **Inverse and brand surfaces.** The tint borrows the secondary button's hover colours. If accepted,
  Select needs fill tokens of its own on each surface.
- **The feel of the blink.** Good enough for now (John, 20 December 2026). It could be refined further
  before promoting.
- **The blink rule.** The foundations doc has the eye blink when pressed. Here it also blinks when the
  list closes, so the arrow can turn back.

## To promote

1. Add the fill colours to every `tokens/semantic/surface-*.json`, with contrast pairs in
   `scripts/build-tokens.js`, and the tokens above to `tokens/component/select.json`.
2. Move the code into `src/components/Select/`, renaming `pl-select-refresh` to `pl-select`.
3. Update "Whose turn is it?" in `docs/design-foundations.md`: selects and their lists have no beak,
   and the select's arrow is an eye.
4. Add stories, guidance, keyboard tests and prompt tests for icons, second lines, groups and plain
   HTML, and update Figma.
5. Delete this folder and record the decision in `docs/decisions.md`.
