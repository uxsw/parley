---
name: Skeleton
status: alpha
summary: Lines that stand in for text on its way, and hold its space so nothing jumps when it arrives.
css: pl-skeleton
react: Skeleton
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=152-151
---

## When to use

- When text takes about a second or longer to arrive, and you know roughly how much there will be, such as an answer from AI or
  a card's description.
- Where a gap would look broken, or where the page would jump as the text arrives.

## When not to use

- For something a person started with a button, such as saving. Use Button's `loading`.
- For a wait of more than about 10 seconds. Say what is happening and how far it has got.
- When nothing was found, or something went wrong. Say so in words, or use an Alert.
- For pictures, tables, buttons or fields. It only stands in for text.

## How many lines

- Set `lines` to what usually arrives. The default is 3.
- It's exactly as tall as that many lines of the text around it, at any size. Put it where the text will go, not beside it.
- The last line is shorter, as in most paragraphs. A single line is full width.
- If the text could be longer, content below will still move down as it arrives.

## Showing and removing it

- Show what you already know, such as a card's title, and use a skeleton only for what's missing.
- It holds its space at once, but the lines wait 0.3 seconds to appear. A quick answer never flashes, so don't add a
  delay of your own.
- Swap it for the text as soon as there is some. Load each part of a page separately, so one slow part doesn't hold up the rest.
- Always replace it with something: the text, or a message that it couldn't load.

## Movement

- A band of light passes over the lines together, so people can see that something is still happening.
- The light is always neutral. The gradient that means AI is never used here, even when AI is writing.
- With reduced motion the lines stay still, so say what is happening in words too.

## Accessibility

- Screen readers skip it. Say what is happening in an element with `role="status"`, such as "Loading recent activity…".
- Keep that element on the page the whole time, and change only the words in it. Screen readers often miss a message that
  arrives together with its element.
- Make the message specific, and empty it when the text arrives. If everyone can't tell what's loading from what's around it,
  let everyone see the message. Otherwise use `pl-visually-hidden`.
- Put `aria-busy="true"` on the area that's waiting, and take it off when it's done.
- Don't put it inside a heading or a link. Screen readers would find one with nothing in it.
- In high contrast mode the lines take the system's own colour for inactive things, and the light is gone.

## Examples

```tsx
<Card title="Recent activity" aria-busy={loading}>
  <p className="pl-visually-hidden" role="status">
    {loading ? 'Loading recent activity…' : ''}
  </p>
  {loading ? <Skeleton lines={2} /> : <p>{activity}</p>}
</Card>
```

```html
<div class="pl-skeleton" aria-hidden="true">
  <span class="pl-skeleton__line"></span>
  <span class="pl-skeleton__line"></span>
  <span class="pl-skeleton__line"></span>
</div>
```
