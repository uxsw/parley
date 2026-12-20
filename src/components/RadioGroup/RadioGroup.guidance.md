---
name: RadioGroup
status: alpha
summary: Lets people choose exactly one answer from a short list of options.
css: pl-radio
react: RadioGroup
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-381
---

## When to use

- For a question with one answer from a short list, roughly six options or fewer.
- For yes or no questions, with `inline`.

## When not to use

- When people can choose more than one. Use a CheckboxGroup.
- For long lists. Use a Select, or a Combobox for lists too long to scan.
- For an on/off setting that takes effect straight away. Use a Switch.

## Content

- The legend is the question. Labels are the answers, short and parallel.
- Order options logically (alphabetically, by frequency, or in a natural sequence).
- Usually leave nothing selected, so people make a choice rather than accept a default.
- Add an option such as "None of these" or "I don't know" if not every answer is covered.

## Accessibility

- Native `<input type="radio">` elements sharing a `name`: arrow keys move between options,
  and they work without JavaScript.
- Grouped in a fieldset with the question as its legend.
- Errors go on the group; every radio in it is marked `aria-invalid`.
- The selected radio is a filled disc with an open pupil, so it is not shown by colour
  alone. The pupil shuts while pressed and opens again, except with reduced motion.

## Examples

```tsx
<RadioGroup
  legend="How would you like to be contacted?"
  name="contact"
  options={[
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
  ]}
/>
```

```html
<fieldset class="pl-fieldset">
  <legend class="pl-fieldset__legend">How would you like to be contacted?</legend>
  <div class="pl-fieldset__content">
    <div class="pl-radio">
      <input class="pl-radio__input" type="radio" id="contact-email" name="contact" value="email" />
      <label class="pl-radio__label" for="contact-email">Email</label>
    </div>
  </div>
</fieldset>
```
