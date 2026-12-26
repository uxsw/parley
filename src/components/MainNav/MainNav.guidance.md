---
name: MainNav
status: alpha
summary: A site's main links. A row when there's room, and a menu that fills the screen below the header when there isn't.
css: pl-main-nav
react: MainNav
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=141-546
---

## When to use

- In the Header recipe, which puts it in place for you. Use Header rather than MainNav on its own.
- For two to seven main places, with an optional second group for places outside the site.

## When not to use

- For a list of actions, such as "Rename" and "Delete". Use Menu.
- To switch between views of one thing. Use Tabs.
- For a long list, or places inside places. The menu scrolls, but its large links are meant for a few. That
  needs navigation down the side, which Parley doesn't have yet.
- For the links at the bottom of a page. Use Footer.

## Row or menu

It goes by the width of the header, not the screen. Set where it changes with `collapseBelow`: `sm` is 40rem, `md` is
60rem and `lg` is 80rem. Use the smallest at which every link fits in one row, and check it with your longest
language. If the links still don't fit, they wrap.

In the menu, the main links are large and `endLinks` are smaller, at the bottom. People can see at a glance which
are the site's own.

Links in a menu are found less often than links on the page. Put the most important ones in the page as well.

## The menu button

It's an icon alone, with no outline and no visible word: lines, which become a cross while the menu is open. That only works because
it's at the top of a page, where people expect it. Anywhere else, use a Button with a word on it.

Screen readers hear its name, "Menu", and whether it's expanded. Change the name with `menuLabel` if your site isn't in
English.

## A drawing

`art` puts a drawing in the bottom corner of the open menu, such as your mark. It's decoration, so it's hidden from
screen readers and left out on short screens. Leave it out unless it's part of your brand.

## Accessibility

- It's a named `nav` with one list for each group, so screen reader users can jump to it and hear how many links there
  are. If a page has a second `nav`, give each a different `label`.
- They're links, not a menu of actions, so Tab moves through them and arrow keys do nothing.
- Enter or Space on the button opens the menu. Escape closes it and returns focus to the button.
- Tabbing past the last link closes it, so the keyboard never moves around the page hidden behind.
- The current link is announced, and underlined as well as coloured.
- The browser opens and closes it, so it works before any JavaScript has loaded.
- With reduced motion set, the menu fades in instead of unfolding, and nothing moves.

## Examples

```tsx
// In a page, through Header
<Header
  logo="Acme"
  homeLabel="Acme, home"
  skipTo="#main"
  collapseBelow="sm"
  links={links}
  endLinks={endLinks}
/>

// On its own, only if you're building a header of your own. Around it goes an element with the class
// pl-header, which it takes its width and position from.
<MainNav
  collapseBelow="sm"
  links={[
    { label: 'Projects', href: '/projects', current: 'page' },
    { label: 'Usage', href: '/usage' },
  ]}
  endLinks={[{ label: 'Support', href: 'https://support.example.com' }]}
/>
```

```html
<nav class="pl-main-nav pl-main-nav--collapse-sm" aria-label="Main">
  <button
    type="button"
    class="pl-button pl-button--tertiary pl-button--lg pl-button--icon-only pl-main-nav__button"
    aria-label="Menu"
    popovertarget="main-menu"
  >
    <span class="pl-button__icon" aria-hidden="true">
      <span class="pl-main-nav__icons">
        <span class="pl-icon pl-icon--md pl-main-nav__lines"
          ><svg><use href="/icons.svg#pl-icon-menu" /></svg
        ></span>
        <span class="pl-icon pl-icon--md pl-main-nav__cross"
          ><svg><use href="/icons.svg#pl-icon-close" /></svg
        ></span>
      </span>
    </span>
  </button>
  <div class="pl-main-nav__panel" id="main-menu" popover>
    <ul class="pl-main-nav__links" role="list">
      <li>
        <a class="pl-link pl-link--nav pl-main-nav__link" href="/projects" aria-current="page"
          >Projects</a
        >
      </li>
      <li><a class="pl-link pl-link--nav pl-main-nav__link" href="/usage">Usage</a></li>
    </ul>
    <ul class="pl-main-nav__end" role="list">
      <li>
        <a class="pl-link pl-link--nav pl-main-nav__link" href="https://support.example.com"
          >Support</a
        >
      </li>
    </ul>
  </div>
</nav>
```
