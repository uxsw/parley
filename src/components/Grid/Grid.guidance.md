---
name: Grid
status: alpha
summary: Lays out items of equal importance in equal columns, as many as fit the space it's in.
css: pl-grid
react: Grid
figma: Grid
---

## When to use

- For a set of similar things side by side: cards, live examples, short links with a description, numbered steps.
- When each item matters as much as the next. Every column is the same width.

## When not to use

- When a recipe already arranges what you're showing. Look for one first.
- For items in one column, or a row of buttons. Use Stack.
- For two columns of different widths, such as a heading with words beside it. Parley has no layout for that yet.
- For key figures with a few words each. Use StatGroup.
- For rows of the same details that people compare down a column. Use a table.
- For the fields of a form. One column is easier to follow.

## Columns

- Choose how narrow a column may get with `min`, not how many columns there are. Grid fits as many as it can, and
  they share the width equally.
- `min="sm"` is 12rem, for short items such as a few words each. `min="md"` is 16rem, for cards and most other
  things, and is the default. `min="lg"` is 24rem, for items that need room, such as a form or a large picture.
- It goes by the space it's in, not the screen. The same Grid works across a page, in a sidebar and in a Dialog, so
  never add media queries to it.
- With fewer items than would fill one row, they widen to fill it. One item alone takes the full width.
- The last row can be short: four items in a space for three leave one on its own.

## Spacing

- `gap="sm"` is 16px, for small items that belong closely together. `gap="md"` is 24px, for cards and most other things,
  and is the default. `gap="lg"` is 32px, for large items, or text with no border around it.
- The gap is the same across and down. There are only three so that grids look alike. If one really needs something
  else, it probably needs a recipe: say so, and don't override the gap.

## Accessibility

- Use `as="ul"` with `li` children for a set of things, so screen readers say how many there are. Use `as="ol"` when
  the order matters, such as steps. Grid removes the bullets and numbers.
- In plain HTML, add `role="list"` to the `ul` or `ol`. Without it, Safari stops treating a list with no bullets as a
  list. In React, Grid adds it.
- Items read across each row, in the order they're written. Never reorder them with CSS: keyboard and screen reader
  users would get a different order from the one people see.

## Examples

With the usual width and gap:

```tsx
<Grid as="ul">
  <Card as="li" title="Monthly revenue" href="/reports/revenue">
    <p>Income by product and region.</p>
  </Card>
  <Card as="li" title="Team activity" href="/reports/activity">
    <p>Who has been working on what.</p>
  </Card>
</Grid>
```

```html
<ul class="pl-grid" role="list">
  <li>…</li>
  <li>…</li>
</ul>
```

With large items:

```tsx
<Grid min="lg" gap="lg">
  …
</Grid>
```

```html
<div class="pl-grid pl-grid--min-lg pl-grid--gap-lg">…</div>
```
