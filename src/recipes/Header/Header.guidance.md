---
name: Header
status: alpha
summary: The top of a site or app. A logo that goes home, the main links, and a few controls.
css: pl-header
react: Header
figma: Header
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
| Links     | Link, with `variant="nav"`                                         | Two to seven, most important first                      |
| End links | A second group at the far end                                      | Optional. For places outside this site, such as support |
| Actions   | Buttons or a Menu                                                  | Optional. One or two, small enough for a phone          |

It has no tokens of its own. Its parts bring theirs, and the spacing comes from the shared scale.

## Content

- Name each place in one or two words, as people would say it: "Projects", not "Project management".
- Keep the same links in the same order on every page.
- Mark where people are. Use `current: 'page'` for the page itself, and `current: true` on the section they're
  somewhere inside.
- Leave out "Home": the logo does that. Say so in `homeLabel`, such as "Acme, home".

## Small screens

When the header is too narrow for a row, its links move into a panel opened by a Menu button. It goes by the
width of the header, not the screen, so it also works beside a side panel.

Set when that happens with `collapseBelow`: `sm` is 40rem, `md` is 60rem and `lg` is 80rem. Use the smallest
at which every link fits in one row, and check it with your longest language. If they still don't fit, they
wrap onto a second row, so nothing is ever cut off.

`actions` stay in view at every size, so keep them small.

## Staying in view

`sticky` keeps the header in view as people scroll. Use it on long pages where people move between places
often. It switches itself off on very short screens, such as a phone on its side. Give the page's `html`
element `scroll-padding-top`, a little taller than the header, so it doesn't cover what people jump to.

## Lining up with the page

`width="page"`, the default, keeps the logo and links within 90rem. `width="full"` runs to the
edges, for an app with a side panel. Use the same `width` on Footer.

If your pages are narrower than 90rem, set `--pl-size-page` on `body`, such as `--pl-size-page: 64rem`. Header
and Footer both follow it.

## Accessibility

- It's a `header` holding a named `nav` with a list, so screen reader users can jump to it and hear how many
  links there are. If a page has a second `nav`, give each a different name.
- "Skip to content" is the first thing the keyboard reaches.
- Tab moves through the links, whether they're in a row or in the menu. They're links, not a menu of actions,
  so arrow keys do nothing.
- Enter or Space on the Menu button opens the panel. Escape closes it and returns focus to the button, and so
  does pressing it again. Pressing elsewhere closes it too.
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
    <nav class="pl-header__nav" aria-label="Main">
      <button
        type="button"
        class="pl-button pl-button--secondary pl-header__menu"
        popovertarget="main-links"
      >
        Menu
      </button>
      <ul class="pl-header__list" id="main-links" role="list" popover>
        <li>
          <a class="pl-link pl-link--nav pl-header__link" href="/projects" aria-current="page"
            >Projects</a
          >
        </li>
        <li><a class="pl-link pl-link--nav pl-header__link" href="/usage">Usage</a></li>
      </ul>
    </nav>
  </div>
</header>
```
