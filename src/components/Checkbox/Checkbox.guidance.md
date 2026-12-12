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
- For a setting that takes effect straight away. Use a Switch.

## Content

- Write labels as answers to the legend's question, and keep them short.
- Say "Select all that apply" in the hint when people can choose several.
- Don't pre-select options unless most people will want them.

## Accessibility

- A native `<input type="checkbox">`, so it works without JavaScript, submits with the form and
  is fully keyboard accessible. The 18px box sits in a 24px target (WCAG 2.5.8), and its label is clickable too.
- Groups use a fieldset and legend (CheckboxGroup does this).
- Errors go on the group; every checkbox in it is marked `aria-invalid`.
- `indeterminate` shows a dash, for a "select all" box when only some items are selected.
- A ticked box also takes the beak corner, so its shape changes as well as its colour.

## Examples

```tsx
<CheckboxGroup
  legend="How can we contact you?"
  hint="Select all that apply"
  name="contact"
  options={[{ value: 'email', label: 'Email' }, { value: 'phone', label: 'Phone' }]}
/>

<Checkbox name="terms" label="I agree to the terms and conditions" />
```

```html
<div class="pl-checkbox">
  <input class="pl-checkbox__input" type="checkbox" id="terms" name="terms" />
  <label class="pl-checkbox__label" for="terms">I agree to the terms and conditions</label>
</div>
```
