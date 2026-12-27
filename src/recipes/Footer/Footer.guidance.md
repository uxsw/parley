---
name: Footer
status: alpha
summary: The bottom of a site or app. Who it belongs to, and the links people look for last.
css: pl-footer
react: Footer
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=142-393
---

## When to use

- At the bottom of every page of a site, the same each time.
- For links people expect to find there: privacy, accessibility, contact, status.

## When not to use

- As the only way to reach something important. Many people never scroll that far, so put it in the Header.
- On app screens where people work all day, unless something in it is required by law.
- For the buttons at the end of a form, Card or Dialog.

## What it's made of

| Part  | What it is                                | Rules                          |
| ----- | ----------------------------------------- | ------------------------------ |
| About | Who made it, the copyright or the licence | Optional. One or two sentences |
| Links | Link, with `variant="subtle"`             | Up to about ten                |

It has no tokens of its own. Its parts bring theirs, and the spacing comes from the shared scale.

If you need more than ten links, they need groups with headings, which Footer doesn't have yet.

## Content

- Repeat the Header's links if pages are long, so people don't have to scroll back up.
- Say who is responsible in plain words: "Made by Acme", not a slogan.
- Leave out "Back to top" and anything already just above it.

## Lining up with the page

Use the same `width` as the Header: `page`, the default, or `full` for an app. Put the page's own content in Container,
so it lines up too. All three follow `--pl-size-page` if you set a narrower page.

For a footer that stands apart from the page, add `data-surface`, such as `subtle` or `inverse`.

## Small screens

The two parts sit side by side when there's room. When there isn't, the links go underneath and wrap.

## Accessibility

- It's a `footer` holding a named `nav` with a list, so screen reader users can jump straight to it.
- Put it outside `main`, or screen readers won't treat it as the page's footer.
- Every link is underlined and meets 4.5:1 contrast on every surface.
- The keyboard reaches the links in the order they're shown.

## Examples

```tsx
<Footer
  links={[
    { label: 'Status', href: '/status' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Accessibility', href: '/accessibility' },
  ]}
>
  © 2026 Acme Ltd
</Footer>

<Footer data-surface="subtle" links={links}>
  <p>
    Made by Acme, under the <Link href="/licence">MIT licence</Link>.
  </p>
</Footer>
```

```html
<footer class="pl-footer">
  <div class="pl-footer__inner">
    <div class="pl-footer__about">© 2026 Acme Ltd</div>
    <nav aria-label="Footer">
      <ul class="pl-footer__list" role="list">
        <li><a class="pl-link pl-link--subtle" href="/status">Status</a></li>
        <li><a class="pl-link pl-link--subtle" href="/privacy">Privacy</a></li>
      </ul>
    </nav>
  </div>
</footer>
```
