---
name: Showcase
status: alpha
summary: Things to look at or try, each with a heading and a few words below.
css: pl-showcase
react: Showcase
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=141-255
---

## When to use

- To show several examples side by side, such as live components, small demonstrations or pictures of features.
- When seeing or trying the thing matters more than reading about it.

## When not to use

- For content people scan and open, such as reports or articles. Use a Grid of Cards.
- For headings with a sentence and nothing to look at. Use Grid.
- For one example on its own. Use Frame, with words beside or below it.

## What it's made of

| Part    | What it is                  | Rules                                             |
| ------- | --------------------------- | ------------------------------------------------- |
| Layout  | Grid                        | Sets its own widths and gaps. Don't override them |
| Example | Frame                       | One thing to look at or try                       |
| Title   | A heading, or a Link in one | A few words                                       |
| Text    | A sentence or two           | Always there                                      |

It has no tokens of its own. Its parts bring theirs, and the spacing comes from the shared scale.

## Content

- Name the thing in the title: "Select", or "An eye that blinks when you choose". Not "Example 1".
- In the text, say what it does or what to try. Keep texts to a similar length, two or three lines at most.
- Give every title a link, or none of them.
- Up to about eight small examples. If there are more, show the best and link to the rest.

## Sizes

- `size="sm"`, the default, is for several examples. It fits up to four across a full page.
- `size="lg"` is for two or three that deserve more attention, with taller frames and larger text.
- Set `align="center"` on an item whose example is narrower than its frame, such as a switch.

## Small screens

It fits as many across as there's space for, down to one. Each caption stays under its own example, and there's more
space between rows than inside them.

## Accessibility

- It's a list, so screen readers say how many examples there are, and each has a heading to jump to.
- Set `headingLevel` to fit the page. It's 3 by default, for a Showcase under a section's h2.
- The keyboard reaches what's in the example first, then the title's link, in the order they're shown.
- A live example is a real control, so give it a label of its own. The title below doesn't name it.

## Examples

```tsx
<Showcase
  items={[
    {
      title: 'TextInput',
      href: '/components/text-input',
      example: <TextInput label="Project name" />,
      text: 'Lets people enter a single line of text.',
    },
    {
      title: 'Switch',
      href: '/components/switch',
      example: <Switch label="Email me updates" />,
      text: 'Turns a single setting on or off.',
    },
  ]}
/>

<Showcase size="lg" items={items} />
```

```html
<ul class="pl-grid pl-grid--min-md pl-grid--gap-md pl-showcase" role="list">
  <li class="pl-showcase__item">
    <div class="pl-frame">…</div>
    <div class="pl-showcase__caption">
      <h3><a class="pl-link" href="/components/switch">Switch</a></h3>
      <div class="pl-showcase__text">Turns a single setting on or off.</div>
    </div>
  </li>
</ul>
```
