---
name: Checkbox
status: alpha
summary: Lets people select any number of options, or confirm a single statement such as agreeing to terms.
css: pl-checkbox
react: Checkbox
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=33-262
---

## When to use

- `CheckboxGroup`: when people can choose more than one answer to a question.
- A single `Checkbox`: to confirm or opt in, such as "I agree to the terms".

## When not to use

- When only one answer is allowed. Use a RadioGroup.
- For a setting that takes effect straight away. Use a Switch: a checkbox waits for the form to be saved.
- To do something, such as delete or filter. Use a Button.
- For more than about 10 options, which are slow to scan. Split them into smaller groups.

## Content

- Write labels as answers to the legend's question, and keep them short.
- Say what ticking the box does, in positive words: "Send me updates", not "Don't send me updates".
- Put any consequence in the `hint`, not the label.
- A label can hold a link, such as to the terms. Open it in a new tab, so people don't lose the form.
- Keep the options in the same order after people choose.
- Say "Select all that apply" in the hint when people can choose several.
- Don't pre-select options unless most people will want them, and never pre-tick consent or anything
  that costs money.

## Checking answers

Checkbox shows an `error` but doesn't decide when. In the form:

- Check on submit, not before, and move focus to the first field with an error, using `ref`. On a
  CheckboxGroup, `ref` is its first checkbox that isn't disabled.
- Put the error on the `Checkbox` when it stands alone, and on the `CheckboxGroup` when it's one of several.
- Clear the error as soon as it's fixed.
- The browser can't check that at least one box in a group is ticked: `required` on a checkbox means that
  box. Check a group yourself.

## Select all

- Offer it for long groups. With about five options or fewer it's one more thing to read.
- Put a `Checkbox` above the group. Set `checked` when every option is ticked, and `indeterminate` when
  only some are. Choosing it then ticks everything.
- `indeterminate` is only how it looks: it isn't sent with the form.
- No other checkbox should change one that people didn't touch.

## Accessibility

- A native `<input type="checkbox">`, so it works without JavaScript and submits with the form.
- Each checkbox is its own Tab stop, and Space ticks or clears it.
- The 18px box sits in a 24px target (WCAG 2.5.8). The label and the gap before it can be clicked too. On a
  touchscreen the target is 36px tall, filling the space between options.
- Groups use a fieldset and legend (CheckboxGroup does this), so the question is announced.
- Errors are announced when they appear and again with the checkbox, and shown with a red border and a
  message with an icon, not by colour alone. In a group, every checkbox is marked `aria-invalid`.
- `indeterminate` shows a dash and is announced as mixed.
- Ticked is shown by the tick as well as the colour.
- In high contrast mode the tick and dash use the system's colours.
- Avoid disabling it without saying why, in a hint or beside the group. There is no read-only checkbox:
  browsers ignore `readonly` on one. Show the answer as text instead.

## Examples

```tsx
<CheckboxGroup
  legend="How can we contact you?"
  hint="Select all that apply"
  name="contact"
  options={[{ value: 'email', label: 'Email' }, { value: 'phone', label: 'Phone' }]}
/>

<Checkbox
  name="terms"
  label={
    <>
      I agree to the <Link href="/terms" external>terms and conditions</Link>
    </>
  }
  error="Agree to the terms and conditions to continue"
/>

<Checkbox
  label="Select all documents"
  checked={chosen.length === documents.length}
  indeterminate={chosen.length > 0 && chosen.length < documents.length}
  onChange={(e) => setChosen(e.target.checked ? documents.map((d) => d.value) : [])}
/>
```

```html
<div class="pl-checkbox">
  <input class="pl-checkbox__input" type="checkbox" id="terms" name="terms" />
  <label class="pl-checkbox__label" for="terms">I agree to the terms and conditions</label>
</div>
```

With an error:

```html
<div class="pl-checkbox">
  <input
    class="pl-checkbox__input"
    type="checkbox"
    id="terms"
    name="terms"
    aria-describedby="terms-error"
    aria-invalid="true"
  />
  <label class="pl-checkbox__label" for="terms">I agree to the terms and conditions</label>
  <div class="pl-checkbox__live" aria-live="polite">
    <p class="pl-checkbox__error" id="terms-error">
      <span class="pl-icon pl-checkbox__error-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
      ></span>
      <span
        ><span class="pl-visually-hidden">Error: </span>Agree to the terms and conditions to
        continue</span
      >
    </p>
  </div>
</div>
```

For a "select all" box, set `indeterminate` in JavaScript. There is no HTML attribute for it.
