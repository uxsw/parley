---
name: Link
status: alpha
summary: Takes people to another page, or another place on the same page.
css: pl-link
react: Link
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Pilotlight?node-id=36-132
---

## When to use

- To navigate: to another page, a section of this page, a file or another site.
- Inside sentences, lists of links, footers and navigation.

## When not to use

- To do something (save, submit, open a dialog). Use a Button.
- For a prominent call to action that navigates, such as "Start now". Use a Button with `href`.

## Variants

| Variant   | Use for                                                        |
| --------- | -------------------------------------------------------------- |
| `default` | Almost everything.                                             |
| `subtle`  | Low-emphasis links that use the text colour, such as a footer. |

`external` opens the link in a new tab, adds an icon and tells screen reader users. Only use it
when leaving the page would lose the user's work, such as a link from a form to guidance.

Use `subtle` wherever a link should be low-emphasis, even if it looks the same as `default` in
the current theme. The default theme already gives links the text colour, so the two match there.
In themes with coloured links, such as civic, `subtle` keeps the text colour.

## Content

- Link text says where it goes: "Read the eligibility guidance", not "click here" or "more".
- Link text makes sense on its own, because screen reader users often list links out of context.
- Don't link the same text to different places on one page.

## Accessibility

- Links are always underlined, so they are not identified by colour alone (WCAG 1.4.1).
- `subtle` links still meet 4.5:1 contrast and keep their underline.
- New-tab links say "(opens in new tab)" to screen reader users.
- Plain `<a>` elements get the default link style without the class.

## Examples

```tsx
<p>You can <Link href="/change">change your answers</Link> before you submit.</p>
<Link href="https://www.w3.org/WAI/" external>Web accessibility guidance</Link>
<Link href="/privacy" variant="subtle">Privacy policy</Link>
```

```html
<a href="/change">change your answers</a>
<a href="/privacy" class="pl-link pl-link--subtle">Privacy policy</a>
<a href="https://www.w3.org/WAI/" class="pl-link" target="_blank" rel="noopener noreferrer">
  Web accessibility guidance<span class="pl-icon pl-link__icon" aria-hidden="true"
    ><svg><use href="/icons.svg#pl-icon-external-link" /></svg
  ></span>
  <span class="pl-visually-hidden"> (opens in new tab)</span>
</a>
```
