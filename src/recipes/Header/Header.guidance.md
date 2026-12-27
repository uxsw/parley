---
name: Header
status: alpha
summary: The top of a site or app. A logo that goes home, the main links, and a few controls.
css: pl-header
react: Header
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=142-250
---

## When to use

- At the top of every page of a site or app, the same each time.
- When people need to move between two to seven main places.

## When not to use

- For a title at the top of a page's content, or the top of a Card or Dialog.
- To switch between views of one thing. Use Tabs.
- For a long list of places, or places inside places. That needs navigation down the side, which Parley doesn't
  have yet.
- On a page with nowhere else to go, such as signing in. A logo on its own is enough.

## What it's made of

| Part      | What it is                                                         | Rules                                                   |
| --------- | ------------------------------------------------------------------ | ------------------------------------------------------- |
| Skip link | A link straight to the content, shown when the keyboard reaches it | Always there. Point `skipTo` at your `main` element     |
| Logo      | Your mark, your name or both, which goes home                      | Always there                                            |
| Links     | MainNav, which has a row and a menu for small screens              | Two to seven, most important first                      |
| End links | A second group in MainNav, at the far end                          | Optional. For places outside this site, such as support |
| Actions   | Buttons or a Menu                                                  | Optional. One or two, small enough for a phone          |

It has no tokens of its own. Its parts bring theirs, and the spacing comes from the shared scale.

## Content

- Name each place in one or two words, as people would say it: "Projects", not "Project management".
- Keep the same links in the same order on every page.
- Mark where people are. Use `current: 'page'` for the page itself, and `current: true` on the section they're
  somewhere inside.
- Leave out "Home": the logo does that. Say so in `homeLabel`, such as "Acme, home".

## Small screens

When the header is too narrow for a row, MainNav moves its links into a menu that fills the screen below the header.
A menu icon opens it, and becomes a cross to close it. The header stays put, so people can still
see whose site it is. It goes by the width of the header, not the screen, so it also works beside a side panel.

Set when that happens with `collapseBelow`: `sm` is 40rem, `md` is 60rem and `lg` is 80rem. Use the smallest
at which every link fits in one row, and check it with your longest language. If they still don't fit, they
wrap, so nothing is ever cut off.

`menuArt` puts a drawing in the corner of the open menu, such as your mark. Leave it out unless it's part of your brand.

`actions` stay in view at every size, so keep them small.

## Staying in view

`sticky` keeps the header in view as people scroll. Use it on long pages where people move between places
often. It switches itself off on very short screens, such as a phone on its side. Give the page's `html`
element `scroll-padding-top`, a little taller than the header, so it doesn't cover what people jump to.

## Lining up with the page

`width="page"`, the default, keeps the logo and links within 90rem. `width="full"` runs to the
edges, for an app with a side panel. Use the same `width` on Footer. Put the page's own content in Container, so it
lines up too.

If your pages are narrower than 90rem, set `--pl-size-page` on `body`, such as `--pl-size-page: 64rem`. Header
Footer and Container all follow it.

## Accessibility

- It's a `header` holding a named `nav`, so screen reader users can jump to it. If a page has a second `nav`, give each
  a different name.
- "Skip to content" is the first thing the keyboard reaches.
- Tab moves through the links, whether they're in a row or in the menu. They're links, not a menu of actions,
  so arrow keys do nothing.
- Enter or Space on the menu button opens the menu. Escape closes it and returns focus to the button. Tabbing past the
  last link closes it too.
- The current link is announced, heavier and underlined, so it isn't shown by colour alone.

## Examples

```tsx
<Header
  logo="Acme"
  homeLabel="Acme, home"
  skipTo="#main"
  collapseBelow="sm"
  links={[
    { label: 'Projects', href: '/projects', current: 'page' },
    { label: 'Usage', href: '/usage' },
    { label: 'Team', href: '/team' },
  ]}
/>
<main id="main">…</main>

// An app, with an account menu
<Header
  logo={<AcmeLogo />}
  homeLabel="Acme, home"
  skipTo="#main"
  width="full"
  links={links}
  endLinks={[{ label: 'Support', href: 'https://support.example.com' }]}
  actions={
    <Menu
      align="end"
      trigger={<Button variant="tertiary" iconEnd={<Icon name="chevron-down" />}>Jo Bloggs</Button>}
      items={[{ label: 'Your profile', href: '/profile' }, { label: 'Sign out', onSelect: signOut }]}
    />
  }
/>
```

```html
<header class="pl-header pl-header--collapse-sm">
  <a class="pl-link pl-link--subtle pl-header__skip" href="#main" data-surface="inverse"
    >Skip to content</a
  >
  <div class="pl-header__inner">
    <a class="pl-header__home" href="/" aria-label="Acme, home">Acme</a>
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
  </div>
</header>
```
