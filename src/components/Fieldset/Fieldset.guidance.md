---
name: Fieldset
status: alpha
summary: Groups related controls under a legend, such as a set of radios or the parts of an address.
css: pl-fieldset
react: Fieldset
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=35-246
---

## When to use

- Around any set of controls that answer one question: radios, checkboxes, or several inputs
  such as an address or a date. RadioGroup and CheckboxGroup include it.

## When not to use

- Around a single control. Use Field (TextInput, Textarea, Select and Combobox include it).
- For visual grouping only. Use Stack or a surface.
- Around a whole form. Its heading already says what it's for.

## Content

- The legend is the question: "What is your address?", "How would you like to be contacted?".
- Keep it short: some screen readers repeat it with every control in the group. Extra detail goes in the
  hint.

## Checking answers

Fieldset shows an `error` but doesn't decide when. In the form:

- When the group as a whole is wrong, put the error on the Fieldset: "Select how you would like to be
  contacted", or "Enter an email address or a phone number".
- When one control is wrong, such as a missing postcode, put the error on that control, so people can see
  which one to fix. Don't repeat it on the Fieldset.
- On submit, move focus to the control with the error, or to the first control in the group if the error is
  on the Fieldset.

## Accessibility

- A `<fieldset>` and `<legend>` tell screen reader users which question each control belongs to.
- Hint and error are linked to the group with `aria-describedby`.
- An error that appears later is announced, without interrupting. In plain HTML, keep the
  `pl-fieldset__live` element on the page and put the error inside it when there is one.
- `aria-invalid` isn't allowed on a fieldset. RadioGroup and CheckboxGroup set it on each option for you.
- An error shows its message under the options with an icon, plus "Error:" for screen reader
  users, so it is not shown by colour alone.

## Examples

```tsx
<Fieldset legend="What is your address?">
  <TextInput label="Address line 1" autoComplete="address-line1" />
  <TextInput label="Postcode" autoComplete="postal-code" error={postcodeError} />
</Fieldset>

<Fieldset legend="How can we contact you?" hint="Fill in at least one" error={error}>
  <TextInput label="Email address" type="email" autoComplete="email" />
  <TextInput label="Phone number" type="tel" autoComplete="tel" />
</Fieldset>
```

```html
<fieldset class="pl-fieldset" aria-describedby="contact-hint contact-error">
  <legend class="pl-fieldset__legend">How can we contact you?</legend>
  <p class="pl-fieldset__hint" id="contact-hint">Fill in at least one</p>
  <div class="pl-fieldset__content">…</div>
  <div class="pl-fieldset__live" aria-live="polite">
    <p class="pl-fieldset__error" id="contact-error">
      <span class="pl-icon pl-fieldset__error-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
      ></span>
      <span
        ><span class="pl-visually-hidden">Error: </span>Enter an email address or a phone
        number</span
      >
    </p>
  </div>
</fieldset>
```

Without an error, leave its id out of `aria-describedby` and keep the `pl-fieldset__live` element, empty.
