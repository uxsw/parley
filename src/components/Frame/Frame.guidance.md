---
name: Frame
status: alpha
summary: An area that holds something to look at or try, such as a live component or a small picture.
css: pl-frame
react: Frame
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=141-145
---

## When to use

- Around an example, to set it apart from the words that explain it.
- For several examples with captions, use the Showcase recipe, which arranges frames for you.

## When not to use

- For content people read, choose or click as a whole. Use Card.
- To put a box around a section of a page. Use a heading and space, or a surface (`data-surface`).
- Inside a Card or another Frame.

## Sizes

- `size="sm"`, the default, is at least 13rem tall. Use it for several side by side.
- `size="lg"` is at least 17rem tall, for one or two that deserve more attention. What's inside gets no wider than
  20rem, so a field doesn't stretch right across.
- A frame grows if what's in it is taller.

## Alignment

- What's inside fills the width by default, which suits fields, tabs and alerts.
- `align="center"` centres something narrower than the frame, such as a switch or one button.
- Put one thing in a frame. If there are several, put them in a Stack.

## Accessibility

- A frame is only a background and a line. It says nothing to screen readers, so name what's in it: a field still needs its label.
- Everything inside works as normal. If an example is only a picture of something, give it alternative text.

## Examples

```tsx
<Frame>
  <TextInput label="Project name" />
</Frame>

<Frame size="lg" align="center">
  <Switch label="Email me updates" />
</Frame>
```

```html
<div class="pl-frame">…</div>
<div class="pl-frame pl-frame--lg pl-frame--center">…</div>
```
