---
name: Button
status: alpha
summary: Lets people take an action, such as saving, submitting or starting a task. Can also navigate when given an href.
css: pl-button
react: Button
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=8-452
---

## When to use

- To let someone do something: save, submit, continue, add, delete, open a dialog.
- For the main call to action on a page, such as "Start now", even though it navigates.

## When not to use

- For navigation inside a sentence or a list of links. Use a link.
- For choosing between options. Use radios, checkboxes, a switch or tabs.
- For several actions behind one button. Pass the button to a Menu as its `trigger`.
- To show status. Buttons look clickable; use a tag or alert instead.

## Variants

| Variant     | Use for                                                       |
| ----------- | ------------------------------------------------------------- |
| `primary`   | The single most important action in a view. Usually only one. |
| `secondary` | Alternative actions next to a primary, such as Cancel.        |
| `tertiary`  | Low-emphasis actions, such as Skip or Show more.              |
| `danger`    | The button that confirms a destructive action. See below.     |

## Destructive actions

- Use `variant="danger"` for the button that confirms something that can't easily be undone:
  delete, revoke, cancel a running job. It takes the place of the primary, so the view still
  has only one strong button.
- It usually sits in a dialog that has already said what will happen. The button that opens
  that dialog stays `tertiary` or `secondary`, so a table of rows doesn't fill up with red.
- Say what will be destroyed in the label ("Delete key", not "Confirm"), and give the safe
  choice a clear label too ("Keep key"). Put `autoFocus` on the safe choice, so the dialog opens
  with focus there and not on the button that destroys something.
- There is no red tertiary or red text link. The one exception is a destructive item in a Menu. Red is for danger and errors only, never for
  emphasis; the primary button is ember, which is a different hue.
- Avoid destructive actions on the brand surface. The variant works there, but a pale red on
  ember is hard to read as danger.

## Loading

- Set `loading` while the button's own action is in progress, such as saving or sending. A spinner
  takes the start icon's place and the label stays. The button keeps its colours, closes its beak
  and ignores presses, so nothing is sent twice.
- Pass `loading={saving}`, so it is `false` when idle. Screen readers then hear `loadingLabel`
  ("Loading") when it starts. Make it say more if you can, such as "Saving".
- Don't change the label to "Saving…" or use `disabled`. Disabling moves keyboard focus away.
- A button with no start icon gets a little wider as it starts. Leave room beside it, or use
  `fullWidth` on narrow screens.
- Skip it for anything that finishes at once: a spinner that flashes looks like a fault.
- Say how it ended. Loading only says that something started, so show the result or an Alert.
- Links can't load. With reduced motion the spinner fades instead of turning.

## Size and shape

- `md` is the default. Use `sm` in dense UI such as tables and toolbars, and `lg` for a hero
  call to action.
- `shape="default"` is the standard button. The beak, a deep curve at the top-end corner, says it
  is speaking, and the square corner below it (the tip) brings the beak to a point. The other two
  corners are 4px. A disabled button has no beak or tip: all four corners are 4px.
- While a default button is pressed, the beak and tip close to 4px, and they open again on release. A
  round button keeps its shape. This is built in, so don't add a pressed style of your own.
- `shape="round"` makes a pill, or a circle when the button only has an icon. Use it for
  floating actions and icon buttons, and keep shapes consistent within a group.

## Content

- Start with a verb and say what happens: "Save and continue", not "OK" or "Submit".
- Use sentence case. Keep it to a few words, with no full stop.
- Icons support the label; they do not replace it. Only use an icon on its own when its meaning
  is widely understood (close, add, menu, search).
- Use `<Icon>` for the icons Parley names (see Icon), and the icon set's own package for any
  other: with Carbon, `@carbon/icons-react`.

## Layout

- Always put buttons in a row with `Stack direction="row" gap={3}`, wherever they are on a page. Don't
  write a class of your own for it. They wrap when there isn't room.
- Do the same for a button on its own at the end of a form. Placed straight in a column `Stack`, it
  stretches to the full width.
- On a page, such as at the end of a form, put the primary first, then secondary, then tertiary.
- In a dialog, the order is the other way round: the way out first and the main action last, such as
  "Cancel", then "Save changes". Pass the buttons to the dialog's `footer` without a `Stack`. See Dialog.
- Use `fullWidth` on narrow screens or in narrow containers only.

## Accessibility

- Use a real `<button>` for actions and the `href` prop (an `<a>`) for navigation. Never put a
  click handler on a `div`.
- Icon-only buttons must have an `aria-label` that describes the action, such as "Close dialog".
  Icons inside buttons are hidden from assistive technology.
- Avoid disabling buttons. A disabled button gives no reason and is skipped by keyboard users.
  Prefer letting people press it and explaining what is missing. If you must disable it, say
  why nearby.
- A loading button can still be focused, and is announced as unavailable with `loadingLabel` as its
  description. In plain HTML, add `aria-disabled="true"` and the class, stop the click yourself, and
  put the message in a `role="status"` element that is on the page from the start.
- Every size meets the 24 × 24px minimum target size (WCAG 2.5.8). Colours meet contrast on every
  surface; the token build checks this.

## Examples

```tsx
<Stack direction="row" gap={3}>
  <Button>Save and continue</Button>
  <Button variant="secondary">Cancel</Button>
</Stack>

// In the footer of the dialog that explains what will happen: the way out, then the main action
<Button variant="secondary" autoFocus>Keep key</Button>
<Button variant="danger">Delete key</Button>

// Icons Parley names (see Icon), or any icon from the project's icon set package
<Button variant="tertiary" iconStart={<Icon name="close" />} aria-label="Close panel" />
<Button href="/apply" size="lg" iconEnd={<ArrowRight />}>Start now</Button>
<Button shape="round" iconStart={<Add />} aria-label="Add item" />

// While it saves
<Button type="submit" loading={saving} loadingLabel="Saving">Save and continue</Button>
```

```html
<div class="pl-stack pl-stack--row pl-stack--gap-3">
  <button type="button" class="pl-button">Save and continue</button>
  <button type="button" class="pl-button pl-button--secondary">Cancel</button>
</div>

<button type="button" class="pl-button pl-button--round pl-button--icon-only" aria-label="Add item">
  <span class="pl-button__icon" aria-hidden="true"><svg viewBox="0 0 32 32">…</svg></span>
</button>

<!-- While it saves -->
<button
  type="submit"
  class="pl-button pl-button--loading"
  aria-disabled="true"
  aria-describedby="save-status"
>
  <span class="pl-button__spinner" aria-hidden="true"></span>
  Save and continue
</button>
<span id="save-status" role="status" class="pl-visually-hidden">Saving</span>
```

| Class                    | Effect                              |
| ------------------------ | ----------------------------------- |
| `pl-button`              | Base, primary by default            |
| `pl-button--secondary`   | Secondary variant                   |
| `pl-button--tertiary`    | Tertiary variant                    |
| `pl-button--danger`      | Confirms a destructive action       |
| `pl-button--sm` / `--lg` | Size (md has no modifier)           |
| `pl-button--round`       | Pill, or circle with `--icon-only`  |
| `pl-button--icon-only`   | Square (or circle) icon-only button |
| `pl-button--full-width`  | Fills its container                 |
| `pl-button--loading`     | In progress. Add `aria-disabled`    |
| `pl-button__icon`        | Wrapper for an icon, `aria-hidden`  |
| `pl-button__spinner`     | The spinner, in the icon's place    |
