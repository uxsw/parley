---
name: Field
status: alpha
summary: The label, hint and error message around a form control, connected so they are announced together.
css: pl-field
react: Field
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-527
---

## When to use

- You don't usually use Field directly: TextInput, Textarea, Select and Combobox include it.
- Use it to wrap a control Parley doesn't have yet, such as a date or file input, so it gets
  the same label, hint and error treatment.

## When not to use

- For groups of radios or checkboxes. Use RadioGroup or CheckboxGroup, which have a fieldset
  and legend.
- Around several controls that answer one question, such as an address. Use Fieldset, with a Field for
  each control inside it.

## Content

- **Label:** short and specific: "Email address", not "Email" or "Please enter your email".
- **Hint:** only when it helps, such as the format expected: "For example, 27 3 1985".
- **Error message:** say what went wrong and how to fix it: "Enter an email address in the
  correct format, like name@example.com". Not "Invalid input".
- Keep links and buttons out of the hint and error. Screen readers read both as plain text with the
  control, so nobody would know there was a link.

## Checking answers

Field shows an `error` but doesn't decide when. In the form:

- Check when people leave the control, if they changed it, not while they type for the first time.
- Clear the error as soon as the answer is right.
- Check everything again on submit, and move focus to the first control with an error.
- Add `required` to the control itself when an answer is needed. Mark whichever is rarer in the labels,
  usually "(optional)".

## Accessibility

- Every control has a visible `<label>`. Placeholders are not labels: they disappear on typing.
- The hint and error are linked to the control with `aria-describedby`, so they are read with it.
- An error that appears later is announced politely, without moving focus. In plain HTML, keep the
  `pl-field__live` element on the page and put the error inside it when there is one.
- Spread everything Field gives you onto the control. It includes `aria-invalid="false"` until there is an
  error, because Firefox and Safari otherwise announce an empty required control as invalid from the start.
- An error sets `aria-invalid="true"`, turns the border red and shows the message with an icon,
  plus "Error:" for screen reader users, so it is not shown by colour alone.
- The error message sits under the control, next to what it describes. The border stays 1px, so
  nothing on the page moves when an error appears.

## Examples

```tsx
<Field label="Start date" hint="The first day of your new job" error={error}>
  {(control) => (
    <input type="date" name="start-date" required className="pl-text-input" {...control} />
  )}
</Field>
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="start-date">Start date</label>
  <p class="pl-field__hint" id="start-date-hint">The first day of your new job</p>
  <input
    class="pl-text-input"
    type="date"
    id="start-date"
    name="start-date"
    required
    aria-describedby="start-date-hint start-date-error"
    aria-invalid="true"
  />
  <div class="pl-field__live" aria-live="polite">
    <p class="pl-field__error" id="start-date-error">
      <span class="pl-icon pl-field__error-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
      ></span>
      <span><span class="pl-visually-hidden">Error: </span>Enter your start date</span>
    </p>
  </div>
</div>
```

Without an error, set `aria-invalid="false"`, leave the error's id out of `aria-describedby`, and keep the
`pl-field__live` element, empty.
