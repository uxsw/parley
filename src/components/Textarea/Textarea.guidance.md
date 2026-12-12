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

## When not to use

- For short answers. Use a TextInput.

## Size

- Set `rows` to fit the answer you expect (default 5). People can drag it taller.

## Content

- See Field for labels, hints and error messages.
- If there's a limit on length, say so in the hint.

## Accessibility

- Always has a visible label (the `label` prop is required).
- Errors are announced with the field, and shown with a red border and a message with an icon
  under it, not by colour alone.
- While it has focus the field takes the beak corner as well as the focus ring.

## Examples

```tsx
<Textarea label="What happened?" hint="Include dates and places if you know them" rows={6} />
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="what">What happened?</label>
  <textarea class="pl-textarea" id="what" rows="6"></textarea>
</div>
```
