---
name: Container
status: alpha
summary: Keeps a page's content to a sensible width, centred, with space at the edges, in line with Header and Footer.
css: pl-container
react: Container
figma: Container
---

## When to use

- Around the content of a page that has a Header or Footer, so everything starts and ends on the same lines.
- For each section of a page, when sections have their own backgrounds or lines between them.

## When not to use

- Inside another Container. The space at the edges would be added twice.
- Around Header or Footer. They already have the same width and edges.
- For an app that runs to the edges of the screen, with `width="full"` on its Header.
- To put a box around something. Use Card or Frame.
- To keep lines of text short. Limit the text itself with the `size-prose` token, so it still starts in line with the page.

## Page width and edges

- The page width is 90rem, including the space at the edges. On a wider screen the content stays in the middle.
- The space at the edges is 16px on a phone, and grows with the page to 48px.
- It adds nothing above or below: use Stack inside it.
- There are no sizes to choose from. If a whole site is narrower, set `--pl-size-page` on `body`, such as
  `--pl-size-page: 64rem`. Container, Header and Footer all follow it.

## Colour that reaches the edges

Container is as wide as the space it's in, and only its content is narrower. Put `data-surface` on the Container itself
and its colour reaches both sides of the screen.

## Accessibility

- It has no meaning of its own. Use `as` for the right element, such as `as="main"` or `as="section"`.
- A page has one `main`. If sections need their own Container, put them inside a plain `main`.
- When someone zooms in, the space at the edges shrinks as it does on a phone, so more room is left for the content.

## Examples

One Container for the whole page:

```tsx
<Container as="main" id="main">
  <h1>Projects</h1>
</Container>
```

```html
<main class="pl-container" id="main">
  <h1>Projects</h1>
</main>
```

One for each section, the second in a colour that reaches the edges:

```tsx
<main id="main">
  <Container as="section">…</Container>
  <Container as="section" data-surface="inverse">
    …
  </Container>
</main>
```

```html
<main id="main">
  <section class="pl-container">…</section>
  <section class="pl-container" data-surface="inverse">…</section>
</main>
```
