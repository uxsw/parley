---
name: Tabs
status: alpha
summary: Lets people switch between related panels of content without leaving the page.
css: pl-tabs
react: Tabs
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-256
---

## When to use

- To split related content into panels people need one at a time, such as the parts of a record or
  settings grouped by topic. The panels are equals: none has to be read or filled in first.
- For two to seven panels, with labels that fit in one row.

## When not to use

- When people need to compare panels, or read them all. Put them on one page with headings.
- For steps in a process. Use a sequence of pages.
- For navigation between pages. Use links.
- To choose how the same content is shown, or to pick a value. Use a `RadioGroup` or a `Select`.
- For one panel. Use a heading.

## Content

- Labels are short nouns, one or two words: "Reviews", not "See what people are saying". They are
  never cut short, so keep them about the same length.
- Put the tab most people need first. Keep the order fixed, even if another tab gets used more.
- Add a `count` when knowing how much is in a panel helps people decide whether to open it. Don't put
  the number in the label.
- An empty panel says so, and what will appear there. Don't leave it blank.

## Behaviour

- Choosing a tab shows its panel at once, with nothing to confirm.
- When the tabs don't fit, the row scrolls sideways and fades at an edge that has more past it.
  Choosing a tab brings it fully into view, with part of the next one. Tabs never wrap onto a second
  row. If they often don't fit, there are too many: group them, or use separate pages.
- `activationMode="manual"` waits for Enter or Space before showing a panel. Use it when panels are
  slow to load or change the page's address, so arrowing along the row doesn't trigger each one.
- Avoid disabled tabs. They give no reason, and the keyboard skips them. Show the tab and explain in
  its panel instead. If you do use `disabled`, say why next to the tabs.

## Linking to a tab

Tabs don't change the page's address, so a shared link or a reload opens the first one. If people
would want to come back to a tab, keep it in the address: read it when the page loads, pass it as
`value`, and write it back in `onValueChange`. Use your router for this if you have one.

## Forms in tabs

- Add `keepMounted`. Without it, a panel is removed when people leave it, and what they typed is lost.
- A required field on a hidden tab can stop a form from being sent without showing why. Turn off the
  browser's own checks with `noValidate`, check the answers when the form is sent, then open the tab with the
  first error and move focus to the field.
- If everything has to be filled in, use one page with headings instead.

## Accessibility

- Built on Radix Tabs: the tab list is one Tab stop, on the selected tab. Left and right arrow keys move
  between tabs and go round from the last to the first. Home and End jump to the first and last.
  Tab then moves into the panel.
- The panel itself takes focus, so people using a keyboard can always scroll and read it, whatever is in it.
- Give the set a `label` that describes it, such as "Account settings".
- The selected tab is a solid block with the beak corner, which the others don't have, so it is not
  shown by colour alone. The block slides to the tab you choose, except for people who prefer
  reduced motion.
- The focus ring is drawn inside the tab, so you can tell focus from selection when they are on
  different tabs.
- A `count` is read as part of the tab's name: "Comments 3".

## Plain HTML

The CSS works on any markup that follows the ARIA tabs pattern (`role="tablist"`, `role="tab"`
with `aria-selected`, `role="tabpanel"`), but switching tabs needs JavaScript. Until Parley
ships a small script for this, prefer headings and sections in plain HTML.

## Examples

```tsx
<Tabs
  label="Application sections"
  items={[
    { value: 'details', label: 'Details', content: <DetailsPanel /> },
    { value: 'comments', label: 'Comments', count: 3, content: <CommentsPanel /> },
  ]}
/>
```

Keeping the tab in the page's address:

```tsx
const [tab, setTab] = useState(
  () => new URLSearchParams(window.location.search).get('tab') ?? 'details',
);

<Tabs
  label="Application sections"
  value={tab}
  onValueChange={(next) => {
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set('tab', next);
    window.history.replaceState(null, '', url);
  }}
  items={items}
/>;
```

```html
<div class="pl-tabs">
  <div class="pl-tabs__list" role="tablist" aria-label="Application sections">
    <button
      class="pl-tabs__tab"
      type="button"
      role="tab"
      aria-selected="true"
      aria-controls="p1"
      id="t1"
    >
      Details
    </button>
    <button
      class="pl-tabs__tab"
      type="button"
      role="tab"
      aria-selected="false"
      aria-controls="p2"
      id="t2"
      tabindex="-1"
    >
      Comments <span class="pl-tabs__count">3</span>
    </button>
  </div>
  <div class="pl-tabs__panel" role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">…</div>
  <div class="pl-tabs__panel" role="tabpanel" id="p2" aria-labelledby="t2" tabindex="0" hidden>
    …
  </div>
</div>
```
