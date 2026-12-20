---
name: Field
status: alpha
summary: The label, hint and error message around a form control, connected so they are announced together.
css: pl-field
react: Field
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-527
---

## When to use

- You don't usually use Field directly: TextInput and Textarea include it.
- Use it to wrap a control Parley doesn't have yet, such as a date or file input, so it gets
  the same label, hint and error treatment.

## When not to use

- For groups of radios or checkboxes. Those use a fieldset and legend (coming with Radio group
  and Checkbox).

## Content

- **Label:** short and specific: "Email address", not "Email" or "Please enter your email".
- **Hint:** only when it helps, such as the format expected: "For example, 27 3 1985".
- **Error message:** say what went wrong and how to fix it: "Enter an email address in the
  correct format, like name@example.com". Not "Invalid input".

## Accessibility

- Every control has a visible `<label>`. Placeholders are not labels: they disappear on typing.
- The hint and error are linked to the control with `aria-describedby`, so they are read with it.
- An error that appears later is announced politely, without moving focus. In plain HTML, keep the
  `pl-field__live` element on the page and put the error inside it when there is one.
- An error sets `aria-invalid="true"`, turns the border red and shows the message with an icon,
  plus "Error:" for screen reader users, so it is not shown by colour alone.
- The error message sits under the control, next to what it describes. The border stays 1px, so
  nothing on the page moves when an error appears.

## Examples

```tsx
<Field label="Date of birth" hint="For example, 27 3 1985" error={error}>
  {(control) => <input type="date" className="pl-text-input" {...control} />}
</Field>
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="dob">Date of birth</label>
  <p class="pl-field__hint" id="dob-hint">For example, 27 3 1985</p>
  <input
    class="pl-text-input"
    type="date"
    id="dob"
    aria-describedby="dob-hint dob-error"
    aria-invalid="true"
  />
  <div class="pl-field__live" aria-live="polite">
    <p class="pl-field__error" id="dob-error">
      <span class="pl-icon pl-field__error-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
      ></span>
      <span><span class="pl-visually-hidden">Error: </span>Enter your date of birth</span>
    </p>
  </div>
</div>
```
