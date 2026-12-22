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

- Around a single control. Use Field (TextInput and Textarea include it).
- For visual grouping only. Use Stack or a surface.

## Content

- The legend is the question: "What is your address?", "How would you like to be contacted?".
- Put the group's error on the Fieldset, not on each control: "Select how you would like to be
  contacted".

## Accessibility

- A `<fieldset>` and `<legend>` tell screen reader users which question each control belongs to.
- Hint and error are linked to the group with `aria-describedby`.
- An error that appears later is announced, without interrupting.
- An error shows its message under the options with an icon, plus "Error:" for screen reader
  users, so it is not shown by colour alone.

## Examples

```tsx
<Fieldset legend="What is your address?" error={error}>
  <TextInput label="Address line 1" autoComplete="address-line1" />
  <TextInput label="Postcode" autoComplete="postal-code" />
</Fieldset>
```

```html
<fieldset class="pl-fieldset" aria-describedby="address-error">
  <legend class="pl-fieldset__legend">What is your address?</legend>
  <div class="pl-fieldset__content">…</div>
  <p class="pl-fieldset__error" id="address-error">
    <span class="pl-icon pl-fieldset__error-icon" aria-hidden="true"
      ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
    ></span>
    <span><span class="pl-visually-hidden">Error: </span>Enter your address</span>
  </p>
</fieldset>
```
