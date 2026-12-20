---
name: Card
status: alpha
summary: One unit of content in a set that people scan and compare, with an optional picture and actions. The whole card can be a link.
css: pl-card
react: Card
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-224
---

## When to use

- For several similar things that people scan and choose from: reports, articles, products, people.
- When each one makes sense on its own, and has its own destination or actions.

## When not to use

- For one block of content with nothing beside it. The outline is there to separate it from its
  neighbours, so use a heading and space.
- To put a border around a page section. Use a surface (`data-surface`) instead.
- For rows with the same details, which people compare down a column. Use a table.
- To choose one option from a few, such as a plan. Use RadioGroup. Never put a click handler on a card.
- Inside another card.

## Parts

In this order, and all optional:

1. **Media** (`media`): one `img`, `picture`, `video` or `svg` across the top, cropped to 16:9 so titles
   line up along a row.
2. **Title** (`title`): what the card is about, as a real heading.
3. **Body** (`children`): a sentence or two, or a few details.
4. **Footer** (`footer`): actions, or a short detail such as a date. One thing sits at the start; with two,
   the second moves to the far end. Put buttons that belong together in a row Stack.

With no picture to show, leave `media` out. A placeholder looks like a broken image.

## Linked cards

- With `href`, the title becomes a link whose hit area covers the whole card. An arrow beside the title
  shows that the card leads somewhere, including on touch screens, where nothing hovers.
- The card has one destination. Buttons and links in the body or footer sit above the card's link and work
  on their own, such as Save.
- Keep those to one or two. If two actions matter equally, leave out `href` and use a footer with both.
- Never wrap a card in a link. Screen readers would read all of its text as the link's name, and a
  button inside it would be invalid.
- If a card leads nowhere for now, such as an item out of stock, leave out `href` and say why in the body.

## Surfaces

- A card is a white sheet on light surfaces, and a step away from the fill on inverse and brand, so it
  needs no surface of its own.
- To make one card in a set stand out, set `surface="inverse"` or `surface="brand"`. It takes that
  surface's fill, and everything inside adapts.

## Layout

- Put cards in a CSS grid. Cards in a row are the same height, and their footers line up at the bottom.
- Use `as="li"` inside a `<ul>` for a list of cards. Otherwise a card is an `article`.
- Keep titles and text to similar lengths across a set. Card doesn't cut long text short, because people
  couldn't read the rest.
- After a few dozen cards, split them into pages or add a button that loads more.

## Content

- Start the title with the words that set this card apart: "Revenue by region", not "A report showing
  revenue".
- Don't repeat a label such as "Learn more" on every card. Name the thing, or make the card a link.
- Where a button does repeat, such as Save, give each one an `aria-label` that starts with the visible
  words: "Save Monthly revenue".

## Accessibility

- Titles are real headings, so screen reader users can jump between cards. Set `headingLevel` to fit the
  page (default h3).
- A linked card's link is named by its title alone.
- Tab goes to the card's link, then to each control inside it. Enter follows the link.
- The focus ring goes around the whole linked card.
- Use `alt=""` on a decorative picture. If it tells people something the title doesn't, describe it.
- Text in a linked card can't be selected with a mouse, because the link covers it. Don't put something
  people need to copy, such as a reference number, in a linked card.
- On hover the outline and arrow darken and the title is underlined. The arrow also moves a little, unless
  the person has asked for reduced motion.

## Examples

```tsx
<ul className="my-card-grid">
  <Card
    as="li"
    title="Monthly revenue"
    href="/reports/revenue"
    media={<img src="/revenue.png" alt="" />}
    footer={
      <>
        <span>Updated today</span>
        <Button size="sm" variant="secondary" aria-label="Save Monthly revenue">
          Save
        </Button>
      </>
    }
  >
    <p>Income by product and region.</p>
  </Card>
</ul>
```

```html
<article class="pl-card">
  <div class="pl-card__media"><img src="/revenue.png" alt="" /></div>
  <h3 class="pl-card__title">
    <a class="pl-card__link" href="/reports/revenue">Monthly revenue</a>
    <span class="pl-icon pl-card__go" aria-hidden="true"
      ><svg><use href="/icons.svg#pl-icon-go" /></svg
    ></span>
  </h3>
  <div class="pl-card__body"><p>Income by product and region.</p></div>
  <div class="pl-card__footer"><span>Updated today</span></div>
</article>
```
