---
name: Tabs
status: alpha
summary: Lets people switch between related panels of content without leaving the page.
css: pl-tabs
react: Tabs
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-256
---

## When to use

- To split related content into sections people only need one of at a time, such as the parts
  of a record or settings grouped by topic.

## When not to use

- When people need to compare content across tabs, or read it all. Put it on one page with
  headings.
- For steps in a process. Use a sequence of pages.
- For navigation between pages. Use links.

## Content

- Keep labels short (one or two words) and distinct.
- Don't use more tabs than fit comfortably; the list scrolls sideways if it overflows, which
  hides tabs.
- The first tab should be the one most people need.

## Accessibility

- Built on Radix Tabs: the tab list is one Tab stop; arrow keys move between tabs and
  Home and End jump to the first and last. Tab then moves into the panel.
- Give the set a `label` that describes it, such as "Account settings".
- The selected tab is a solid block with the beak corner, which the others don't have, so it is not
  shown by colour alone. The block slides to the tab you choose, except for people who prefer
  reduced motion.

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
    { value: 'address', label: 'Address', content: <AddressPanel /> },
  ]}
/>
```

```html
<div class="pl-tabs">
  <div class="pl-tabs__list" role="tablist" aria-label="Application sections">
    <button class="pl-tabs__tab" role="tab" aria-selected="true" aria-controls="p1" id="t1">
      Details
    </button>
    <button
      class="pl-tabs__tab"
      role="tab"
      aria-selected="false"
      aria-controls="p2"
      id="t2"
      tabindex="-1"
    >
      Address
    </button>
  </div>
  <div class="pl-tabs__panel" role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">…</div>
</div>
```
