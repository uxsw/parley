---
name: TextInput
status: alpha
summary: Lets people enter a single line of text, such as a name, email address or reference number.
css: pl-text-input
react: TextInput
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=29-370
---

## When to use

- For short answers that fit on one line: names, emails, phone numbers, postcodes, references.

## When not to use

- For longer answers. Use a Textarea.
- When there is a small set of answers to choose from. Use radios, checkboxes or a select.

## Size

- `md` is the default. Use `sm` or `lg` to match the size of buttons next to the input.
- The input fills its container. Control its width with the layout, sized to the answer
  expected: a postcode field should be narrower than an email field.

## Content

- See Field for labels, hints and error messages.
- Set `type` and `autoComplete` where they apply (`email`, `tel`, `postal-code`, `name`), so
  phones show the right keyboard and browsers can fill the answer in.
- Use `inputMode="numeric"` rather than `type="number"` for numbers that aren't quantities, such
  as card or account numbers.

## Accessibility

- Always has a visible label (the `label` prop is required).
- Placeholder text meets contrast but is never a substitute for a label or hint.
- Errors are announced with the field, and shown with a red border and a message with an icon
  under it, not by colour alone.
- Avoid disabling inputs: disabled fields are skipped by keyboard users and give no reason.
- While it has focus the field takes the beak corner as well as the focus ring.

## Examples

```tsx
<TextInput label="Email address" type="email" autoComplete="email" hint="We’ll send your receipt here" />
<TextInput label="Postcode" autoComplete="postal-code" error="Enter a real postcode" />
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="email">Email address</label>
  <input class="pl-text-input" id="email" type="email" autocomplete="email" />
</div>
```

| Class                        | Effect                          |
| ---------------------------- | ------------------------------- |
| `pl-text-input`              | Base input (md)                 |
| `pl-text-input--sm` / `--lg` | Size                            |
| `pl-text-input--error`       | Error style (or `aria-invalid`) |
