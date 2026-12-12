---
name: Card
status: alpha
summary: Groups related content and actions in a bordered container. Can make the whole card one link.
css: pl-card
react: Card
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-224
---

## When to use

- For a collection of similar items people scan and choose from: services, articles, products.
- To group a short piece of content with its actions.

## When not to use

- To put a border around a page section. Use a surface (`data-surface`) instead.
- For a single block of content with nothing to compare it to.
- Inside another card.

## Linked cards

- With `href`, the title becomes a link whose hit area covers the whole card.
- An arrow panel at the end of the card (the `go` icon role) shows that it leads somewhere, and
  deepens a step when the card is hovered. React adds it; in plain HTML, add `pl-card--linked` and the icon.
- A linked card can't also have buttons or links inside it (two things to click in one place is
  confusing, and invalid when nested). Use a footer with actions, or a linked card, not both.

## Surfaces

- A card lifts slightly off the surface it sits on (a white sheet on light surfaces), so it needs no
  surface of its own. Set `surface="inverse"` or `surface="brand"` to make a card stand out; it
  then takes that surface's fill, and everything inside adapts.

## Layout

- Put cards in a grid or a Stack. Use `as="li"` inside a `<ul>` for a list of cards, and
  `as="article"` for self-contained items such as posts.
- Set `headingLevel` so card titles fit the page outline (default h3).

## Accessibility

- Titles are real headings, so screen reader users can jump between cards.
- A linked card is a single link named by its title, not a click handler on a `div`.
- The focus ring goes around the whole linked card.
- On hover or focus the arrow panel opens a little and deepens one step. With reduced motion only
  the colour changes.

## Examples

```tsx
<ul className="my-card-grid">
  <Card as="li" title="Renew a licence" href="/renew">
    <p>Renew online in about 10 minutes.</p>
  </Card>
</ul>

<Card title="Your application" footer={<Button size="sm">Continue</Button>}>
  <p>Last saved 3 December.</p>
</Card>
```

```html
<div class="pl-card pl-card--linked">
  <h3 class="pl-card__title"><a class="pl-card__link" href="/renew">Renew a licence</a></h3>
  <div class="pl-card__body"><p>Renew online in about 10 minutes.</p></div>
  <span class="pl-icon pl-card__go" aria-hidden="true"
    ><svg><use href="/icons.svg#pl-icon-go" /></svg
  ></span>
</div>
```
