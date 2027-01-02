---
name: Stat
status: alpha
summary: A key figure with a few words, in a row of two to six. Each can have a picture, and can link to where the figure comes from.
css: pl-stat
react: Stat
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=222-382
---

## When to use

- For a few numbers worth stopping at, such as the top of a dashboard or the facts that open a page.
- When each figure makes sense on its own, in a few words.

## When not to use

- For figures people compare with each other, or look up. Use a Table.
- For one figure in a sentence. Write the sentence.
- For things people scan and choose from, such as reports. Use a Grid of Cards.
- For a chart people read values from. A Stat's picture only supports its number.
- For a status, such as Late or Paid. Say it in words where it matters.

## Parts

Put each `Stat` in a `StatGroup`, which lays them out:

1. **Picture** (`picture`, optional): one `img` or `svg`, cropped to 16:9.
2. **Figure** (`figure`): the number, or a short word such as "None".
3. **Label** (`label`): what it counts.

With `href`, all of it is one link.

## Content

- Write the figure and label so they read as one phrase: "34", "of 40 seats used".
- Write the figure as people should see it, with its unit and commas: "£1,204", "98%". Round it unless the exact number
  matters.
- Keep labels to about five words, and a similar length across the row.
- Say what the number means in the label. The figure is never coloured to say good or bad.
- Use two to six. With more, choose the ones that matter, or use a Table.
- If the figure can change, take it from the same place as the thing it counts, so the two can't disagree.

## Pictures

- Give every Stat in the group a picture, or none of them. Without pictures, each has a line above it. With them, a
  line down each gap ties every picture to its own words.
- Draw them as the [Illustration guide](https://github.com/uxsw/parley/blob/main/docs/illustration.md) says: where there's
  a number, draw that many marks, from the real data.
- Each picture needs a background of its own that fills its frame. In a product, use the same background for the whole row.
- Pictures share the full width, so two or three in a wide space are large. Put the group in a narrower one if that's too much.
- Parley has no pictures to choose from. They belong to your page.

## Layout

- All the figures sit in one row if there's room for every one of them. Otherwise they become a list, with pictures beside
  the words. Nothing is ever left over on a second row.
- It goes by the space the group is in, not the screen, so the same group works in a sidebar. Never add queries to it.
- Don't put a StatGroup in a Grid, or a Stat in a Card.
- On pages people read, `data-type-scale="content"` makes the figures larger. Don't change their size any other way.

## Accessibility

- It's a list, so screen readers say how many figures there are. If no heading introduces it, name it with `aria-label`.
- The figure and its label are read together, and name the link: "214 claims this month".
- Pictures are hidden from screen readers. If one shows something the words don't, such as a rise since last month, say it
  in the label.
- Don't put links or buttons in a figure, label or picture.

## Examples

```tsx
<StatGroup aria-label="Claims at a glance">
  <Stat figure="214" label="claims this month" href="/claims" />
  <Stat figure="34" label="of 40 seats used" href="/seats" />
  <Stat figure="3" label="of 12 open claims are late" href="/claims/late" />
</StatGroup>
```

With pictures:

```tsx
<StatGroup aria-label="Claims at a glance">
  <Stat figure="214" label="claims this month" picture={<img src="/claims.svg" alt="" />} />
  <Stat figure="34" label="of 40 seats used" picture={<img src="/seats.svg" alt="" />} />
</StatGroup>
```

In plain HTML, use a `div` in place of the `a` if it isn't a link:

```html
<div class="pl-stat-group">
  <ul class="pl-stat-group__items" role="list" aria-label="Claims at a glance">
    <li class="pl-stat">
      <a class="pl-stat__content" href="/claims">
        <span class="pl-stat__picture" aria-hidden="true"><img src="/claims.svg" alt="" /></span>
        <span class="pl-stat__words">
          <span class="pl-stat__figure">214</span>
          <span class="pl-stat__label">claims this month</span>
        </span>
      </a>
    </li>
    <li class="pl-stat">…</li>
  </ul>
</div>
```
