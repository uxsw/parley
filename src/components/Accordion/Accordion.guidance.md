---
name: Accordion
status: alpha
summary: A set of rows that each open to show more. People scan the titles and open the ones they need, as many at once as they like.
css: pl-accordion
react: Accordion
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=194-109
---

## When to use

- When a page has several sections that most people only need one or two of, such as answers to common
  questions, or the details behind a set of results.
- When people may want more than one open, to compare them.
- When the sections come in an order that's worth keeping, and the titles alone help people choose.

## When not to use

- For something everyone needs, such as a price, a deadline or a warning. Show it.
- For sections people read one after another. Use headings and plain text. It's quicker to scroll than to open
  each one.
- For equals that people only ever need one of, such as the parts of a record. Use Tabs.
- For the main sections of a long page. Rows aren't headings, so people using a screen reader can't jump
  between them. Use real headings.
- For steps in a process. Use a sequence of pages.
- For rows that lead to other pages. Use a list of Links.
- Inside another accordion.

## Parts

Each row is an `AccordionItem`:

1. **Title** (`title`): what the row is about.
2. **Description** (`description`, optional): a sentence under the title, to help people decide whether to open it.
3. **Details** (`meta`, optional): one short thing at the end of the row, such as a count, a date or a status. It
   moves under the title when there isn't room beside it.
4. **Content** (`children`): what the row opens to show. Paragraphs and items in it are spaced for you.

## Content

- Say what's inside in a few words, with the most telling ones first: "Returning something", not "More
  information about returns".
- Give every row in a set the same parts. If one has a description, they all do.
- Never put the only copy of something important in a closed row. If a row has a problem in it, say so in its
  `meta`.
- Titles are plain text. Don't put links, buttons or headings in a title, description or `meta`: the whole row is one
  button. They're fine in the content.

## Behaviour

- The whole row can be pressed, not only the arrow. Opening one row never closes another.
- Rows start closed. Use `defaultOpen` for one that most people need. After that, people open and close them, and a
  change to the page never does. The one exception is a mistake in a form: see Forms in a row.
- Rows can't be disabled. If there's nothing to show yet, leave the row out, or say so in its `meta`.
- `openAllButton` adds a button that opens every row, then closes them all. Use it when there are more than about
  five rows and people may want to read or print them all. Change its words with `openAllLabel` and
  `closeAllLabel` if your site isn't in English.
- What people type in a row is kept when they close it.
- Printing shows every row open.
- Rows slide open in Chrome and Edge. In other browsers, and for people who prefer reduced motion, they open at once.

## Forms in a row

If a form has a mistake in a closed row, open that row, then move focus to the field. Give the `AccordionItem` a `ref`
and set its `open`:

```tsx
const address = useRef<HTMLDetailsElement>(null);
const street = useRef<HTMLInputElement>(null);

function showMistake() {
  if (address.current) address.current.open = true;
  street.current?.focus();
}

<AccordionItem ref={address} title="Billing address">
  <TextInput ref={street} label="Street" name="street" error={error} />
</AccordionItem>;
```

## Linking to a row

Put an `id` on something inside the row's content, and link to that. The browser opens the row and scrolls to it. An
`id` on the row itself scrolls to it but leaves it closed.

## Accessibility

- Built on the browser's own `<details>` and `<summary>`, so it works before any JavaScript has loaded, and the browser's
  own Find looks inside closed rows.
- Tab moves to each row, then into the content of an open one. Enter and Space open and close it. Arrow keys
  scroll the page, as they do anywhere else.
- Screen readers hear the title, description and details together, and whether the row is open.
- The arrow turns as a row opens, so open and closed can be told apart without colour.
- Give the set a heading above it, such as "Common questions", so people know what the rows are about.

## Examples

```tsx
<Stack>
  <h2>Common questions</h2>
  <Accordion>
    <AccordionItem title="Changing a delivery date">
      <p>You can change the date until the day before delivery.</p>
    </AccordionItem>
    <AccordionItem title="Returning something">
      <p>Send it back within 30 days.</p>
    </AccordionItem>
  </Accordion>
</Stack>
```

With a description, details and a button to open them all:

```tsx
<Accordion openAllButton>
  <AccordionItem
    title="Design"
    description="Two people need a laptop."
    meta="12 people"
    defaultOpen
  >
    <p>Led by Amara Osei.</p>
  </AccordionItem>
  <AccordionItem title="Support" description="One role is open." meta="9 people">
    <p>Led by Priya Shah.</p>
  </AccordionItem>
</Accordion>
```

In plain HTML the browser does everything except the Open all button, which needs JavaScript. Add `open` to
a row to start it open.

```html
<div class="pl-accordion">
  <div class="pl-accordion__rows">
    <details class="pl-accordion__item">
      <summary class="pl-accordion__row">
        <span class="pl-icon pl-accordion__arrow" aria-hidden="true"
          ><svg><use href="/icons.svg#pl-icon-chevron-down" /></svg
        ></span>
        <span class="pl-accordion__label">
          <span class="pl-accordion__text">
            <span class="pl-accordion__title">Design</span>
            <span class="pl-accordion__description">Two people need a laptop.</span>
          </span>
          <span class="pl-accordion__meta">12 people</span>
        </span>
      </summary>
      <div class="pl-accordion__content"><p>Led by Amara Osei.</p></div>
    </details>
  </div>
</div>
```
