---
name: Stack
status: alpha
summary: Spaces a group of elements evenly in a column or a wrapping row, using the space scale.
css: pl-stack
react: Stack
figma: Stack
---

## When to use

- Any time you need space between elements. Parley sets no margins on text or components,
  so Stack is how vertical rhythm and groups of buttons get their spacing.

## When not to use

- For things side by side in equal columns, such as a set of cards. Use Grid.
- For space inside a component. Components set their own padding.

## Usage

- `gap` takes a step from the space scale: 0, 1, 2, 3, 4 (default), 5, 6, 8, 10, 12, 16, 20.
  Multiply by 4 for pixels.
- `direction="row"` lays children out in a wrapping row with items centred vertically.
- `align` changes where children sit across the stack: `start`, `center` or `end`. In a row that's
  top to bottom, so `align="end"` lines a button up with the field beside it. In a column it's side to
  side, and children keep their own width instead of stretching. Use it in place of a custom class or
  an inline style.
- For a row of buttons, use `direction="row" gap={3}`. See Layout in Button's guidance.
- Use `as` to render a semantic element, such as `as="ul"`, `as="section"` or `as="form"`.
- Nest stacks for different spacing at different levels.

## Accessibility

- Stack only affects layout. Choose the element with `as` so the structure is meaningful.
- Visual order matches source order, so reading and tab order stay logical.

## Examples

```tsx
<Stack as="form" gap={6}>
  <h2>Your details</h2>
  <Stack gap={4}>{/* fields */}</Stack>
  <Stack direction="row" gap={3}>
    {/* buttons */}
  </Stack>
</Stack>
```

```html
<div class="pl-stack pl-stack--gap-6">…</div>
<div class="pl-stack pl-stack--row pl-stack--gap-3">…</div>
<div class="pl-stack pl-stack--row pl-stack--align-end pl-stack--gap-3">…</div>
```
