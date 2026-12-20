---
name: Textarea
status: alpha
summary: Lets people enter longer answers that can run over several lines.
css: pl-textarea
react: Textarea
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=31-194
---

## When to use

- For answers that may be a sentence or more: descriptions, comments, explanations.
- For a whole address in one field, when people may be in different countries
  (`autoComplete="street-address"`).

## When not to use

- For short answers that fit on one line. Use a TextInput.
- When people need bold, lists or links in their answer. A textarea only holds plain text, and Parley
  has no rich text editor.

## Size

- Set `rows` to the answer you expect: 2 or 3 for a short comment, 5 (the default) or 6 for a message.
  The height tells people how much to write.
- It grows as people type, up to about 17 lines, then scrolls inside. Older browsers keep the height
  from `rows`, and people can drag it taller.
- Use `fixed` only where growing would push something out of place. It keeps the height from `rows`, with
  a handle to drag it taller.
- It fills its container. Control its width with the layout.
- Text is 14px, and 16px on touchscreens, because Safari on iPhone zooms the page in on anything
  smaller.

## Length limits

- Set a limit only when there is a real one, such as what a database can store.
- Use `characterLimit`, not `maxLength`. Browsers silently cut off what is pasted past a `maxLength`.
- The limit is always shown under the field ("Up to 500 characters"), so leave it out of the hint. In the
  last fifth it becomes a count: "42 characters left", then "12 characters too many".
- Going over turns the field red but doesn't stop the form. Check the length on submit, and again on the
  server.

## Content

- See Field for labels, hints and error messages.
- Labels are nouns or a short question: "Message", "What happened?"
- Say what to include in the hint, not a placeholder, which disappears as soon as people type.
- Use `readOnly` for text people can select and copy but not change. Unlike a disabled field, the
  keyboard can reach it and it is submitted with the form.

## Checking answers

Textarea shows an `error` but doesn't decide when. In the form:

- Say nothing while someone types for the first time. Check when they leave the field, if they typed
  anything, and clear the error as soon as it's fixed.
- Check everything again on submit, and move focus to the first field with an error, using `ref`.
- Keep what they typed. Trim spaces from the start and end, but leave the line breaks inside alone.

## Accessibility

- Always has a visible label (the `label` prop is required).
- Enter starts a new line and Tab moves to the next field. Don't change either. If you add a shortcut to
  send, use Command or Control with Enter, and keep a visible button.
- Errors are announced when they appear and again with the field, and shown with a red border and a
  message with an icon under it, not by colour alone.
- The limit is read out with the field. Near it, the count is announced after a pause in typing, not with
  every letter.
- Avoid disabling it: disabled fields are skipped by keyboard users and give no reason.
- While it has focus the field takes the beak corner as well as the focus ring. A read-only field only
  has the ring.

## Examples

```tsx
<Textarea label="What happened?" hint="Include dates and places if you know them" rows={6} />
<Textarea label="Message" name="message" characterLimit={500} />
<Textarea label="Message" error="Enter a message" />
<Textarea label="Delivery notes" defaultValue="Leave with a neighbour" rows={2} readOnly />
```

In plain HTML, always set `rows`: the field grows from there.

```html
<div class="pl-field">
  <label class="pl-field__label" for="what">What happened?</label>
  <textarea class="pl-textarea" id="what" rows="6"></textarea>
</div>
```

A count needs your own JavaScript to change the words.

```html
<div class="pl-field">
  <label class="pl-field__label" for="message">Message</label>
  <textarea
    class="pl-textarea"
    id="message"
    rows="5"
    aria-describedby="message-count"
    aria-invalid="true"
  ></textarea>
  <p class="pl-textarea__count pl-textarea__count--over" id="message-count">
    <span class="pl-icon pl-textarea__count-icon" aria-hidden="true"
      ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
    ></span>
    <span>12 characters too many</span>
  </p>
</div>
```

| Class                      | Effect                                            |
| -------------------------- | ------------------------------------------------- |
| `pl-textarea`              | Base textarea. Grows from `rows`                  |
| `pl-textarea--fixed`       | Keeps its height, with a handle to drag it taller |
| `pl-textarea--error`       | Error style (or `aria-invalid="true"`)            |
| `pl-textarea__count`       | The limit, or how many characters are left        |
| `pl-textarea__count--over` | Over the limit                                    |
| `pl-textarea__count-icon`  | On the icon beside the words, when over the limit |
