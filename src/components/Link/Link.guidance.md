---
name: Link
status: alpha
summary: Takes people to another page, or another place on the same page.
css: pl-link
react: Link
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-132
---

## When to use

- To navigate: to another page, a section of this page, a file or another site.
- To start an email or a phone call.
- Inside sentences, lists of links, footers and navigation.

## When not to use

- To do something (save, submit, open a dialog). Use a Button. If nothing loads or opens, it isn't a
  link, so never use `href="#"` with a click handler.
- To switch between panels on the same page. Use Tabs.
- For a prominent call to action that navigates, such as "Start now". Use a Button with `href`.

## Variants

| Variant   | Use for                                                                                                   |
| --------- | --------------------------------------------------------------------------------------------------------- |
| `default` | Almost everything.                                                                                        |
| `subtle`  | Low-emphasis links that use the text colour, such as a footer.                                            |
| `nav`     | A row or list of links inside a `nav`, such as a header's. No underline until it's pointed at or current. |

Use `subtle` wherever a link should be low-emphasis, even though it looks almost the same
as `default` in the default theme, where links are near-black. In a project that gives links a
colour, `subtle` keeps the text colour.

Only use `nav` inside a `nav` element, where every item is a link. Anywhere else, people couldn't tell it
from ordinary text. For a site's or app's main navigation, use the Header recipe, which has it already.

## Links that open a new tab

`external` opens the link in a new tab, adds an icon and tells screen reader users. Links open in the
same tab by default, even to other sites, because a new tab takes away the Back button. Only use
`external` when leaving the page would lose the user's work, such as a link from a form to guidance.

Use `external`, not `target="_blank"`, which gives no warning. It adds `rel="noopener noreferrer"`, and
keeps any `rel` of your own, such as `nofollow ugc` on links other people have posted.

## Content

- Link text says where it goes: "Read the eligibility guidance", not "click here" or "more".
- Link text makes sense on its own, because screen reader users often list links out of context.
- Put the words that differ first: "Refund policy", not "Our policy on refunds".
- Use the same text for the same destination, and different text for different ones.
- Link only the words that name the destination, in sentence case, with no full stop inside the link.
- Give a download its format and size: "Media kit (PDF, 2.4MB)".
- Use the email address or phone number itself as the link text, so people can copy it if nothing opens.

## The current page

In a list of links such as a menu, put `aria-current="page"` on the link to the page people are on, or
`aria-current="location"` for a section of the page. Screen readers announce it, and Link makes it
semibold. With `variant="nav"` it also gets a petrol line under it.

## Accessibility

- Links are always underlined. In the default theme they are nearly the colour of the text around
  them, so the underline is what marks them (WCAG 1.4.1). Never remove it. The exception is `nav`, where the
  row of links is what marks them.
- `subtle` links still meet 4.5:1 contrast and keep their underline.
- New-tab links say "(opens in new tab)" to screen reader users.
- Enter follows a link. Space scrolls the page, as on any website.
- Links in a sentence can be any height. In a list, menu or footer, leave at least `gap={2}` between them:
  a link is 21px tall, and WCAG 2.5.8 asks for 24px or enough space around it.
- The new-tab icon stays with the last word when the link wraps, and long web addresses wrap too.
- Plain `<a>` elements get the default link style without the class, but not the current page style.

## Examples

```tsx
<p>You can <Link href="/change">change your answers</Link> before you submit.</p>
<Link href="https://www.w3.org/WAI/" external>Web accessibility guidance</Link>
<Link href="/privacy" variant="subtle">Privacy policy</Link>
<Link href="/media-kit.pdf" download>Media kit (PDF, 2.4MB)</Link>

<nav aria-label="Reports">
  <Stack direction="row" gap={6}>
    <Link href="/sales" variant="nav" aria-current="page">Sales</Link>
    <Link href="/returns" variant="nav">Returns</Link>
  </Stack>
</nav>

<nav aria-label="Account">
  <Stack gap={3}>
    <Link href="/profile">Profile</Link>
    <Link href="/billing" aria-current="page">Billing</Link>
  </Stack>
</nav>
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
