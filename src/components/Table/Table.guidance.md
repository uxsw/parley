---
name: Table
status: alpha
summary: Rows of the same details, for looking things up and comparing them down a column. It scrolls sideways when there isn't room.
css: pl-table
react: Table
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=200-366
---

## When to use

- When every item has the same details and people compare them, such as invoices, deployments or plans.
- When people look up one detail about one item, such as a price or a date.
- When people act on items one at a time, from the end of each row.

## When not to use

- For items people choose from by what they are, not by comparing details. Use Cards in a Grid, or a list of Links.
- For one item and its details. A table with one row is hard to read.
- To put things side by side on a page. Use Grid.
- To choose one of a few options. Use RadioGroup.
- For hundreds of rows. Split them into pages, or let people narrow them down first.
- When people need to sort by a column or select several rows. Parley can't do that yet.

## Parts

1. **Caption** (`caption`, required): what the table shows.
2. **Column headings**: a `TableHeader` for each column, in a `<tr>` in the `<thead>`.
3. **Rows**: ordinary `<tr>`s in a `<tbody>`.
4. **Row heading**: a `TableHeader` with `scope="row"`, for the cell that names the row. It's usually the first.
5. **Cells**: a `TableCell` for everything else.

## Content

- Say what the rows are in the caption: "Invoices from 2026", not "Table of data". If a heading straight above says the same,
  add `hideCaption`. Screen readers still hear it.
- Column headings sit at the bottom of their row, so a short one stays next to its column when another wraps.
- Keep column headings to a word or two, and put the unit there: "Amount (£)".
- Put the column that names the row first, then the ones people compare most.
- Write every cell in a column the same way, with the same number of decimal places.
- Never leave a detail empty. Say "None", or "Not yet". Only a cell for actions can be empty, when there's nothing to do.
- When there are no rows, leave the table out and say why, with what to do next. While rows load, say so in an element
  with `role="status"`.

## Numbers

- Add `numeric` to numbers people compare, such as amounts and counts, and to the heading of their column. They line up at the end,
  so a bigger number looks bigger. They never wrap.
- Don't add it to numbers that are really names, such as an order number or a phone number, or to dates.

## Links and buttons in rows

- Link the name of the row to its own page. Don't make the whole row a link or give it a click handler.
- Put actions in the last column. Use small, quiet buttons (`size="sm"`, `variant="tertiary"`), or a Menu when there are more
  than two.
- Always show them. People on touch screens and keyboards can't hover to find them.
- Give each one a name that includes the row: "Cancel INV-2043". Add the extra words with `pl-visually-hidden`.
- A row with a link, or a quiet or primary button, in it is tinted under the pointer, and while something in it has focus. Rows with nothing to
  press aren't, and nor are rows with an outlined button or field.

## Small screens

- Text wraps to fit. In a space as narrow as a phone that would squeeze the columns, so the table scrolls sideways in its own
  box instead, and the page stays still. The edge fades where there's more to see.
- The caption wraps to the width people can see, and stops short of the fade. Once the table is scrolled, it moves with it.
- Rows never turn into cards, because people couldn't compare down a column.
- Leave out columns people can do without. Four or five is comfortable, and fewer is better on a phone.

## Accessibility

- It's a real HTML table, so screen readers can move through it cell by cell and hear the headings.
- Every column needs a heading, including one for buttons. If you'd rather not show its words, put them in
  `pl-visually-hidden`.
- When the table is too wide for its box, Tab moves to the box and the arrow keys scroll it. Its name is the caption. When it all fits, Tab
  skips it.
- Tab moves through the links and buttons in the rows, in reading order.
- Never show a status by colour alone. Write it: "Failed".
- Don't merge cells. Screen readers lose track of which heading goes with which cell.

## Examples

```tsx
<Table caption="Invoices from 2026">
  <thead>
    <tr>
      <TableHeader>Invoice</TableHeader>
      <TableHeader>Customer</TableHeader>
      <TableHeader numeric>Amount (£)</TableHeader>
      <TableHeader>Actions</TableHeader>
    </tr>
  </thead>
  <tbody>
    <tr>
      <TableHeader scope="row">
        <Link href="/invoices/2043">INV-2043</Link>
      </TableHeader>
      <TableCell>Harbour Coffee</TableCell>
      <TableCell numeric>1,250.00</TableCell>
      <TableCell>
        <Button size="sm" variant="tertiary">
          Cancel<span className="pl-visually-hidden"> INV-2043</span>
        </Button>
      </TableCell>
    </tr>
  </tbody>
</Table>
```

In plain HTML, keep `role`, `tabindex` and `aria-labelledby` on the box, so the table can always be scrolled with a keyboard. React
takes them away when everything fits.

```html
<div class="pl-table" role="group" tabindex="0" aria-labelledby="invoices">
  <table class="pl-table__table">
    <caption id="invoices" class="pl-table__caption">
      <span class="pl-table__caption-text">Invoices from 2026</span>
    </caption>
    <thead>
      <tr>
        <th scope="col" class="pl-table__header">Invoice</th>
        <th scope="col" class="pl-table__header pl-table__header--numeric">Amount (£)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row" class="pl-table__header">INV-2043</th>
        <td class="pl-table__cell pl-table__cell--numeric">1,250.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

To hide the caption in plain HTML, give the `<caption>` the class `pl-visually-hidden` instead.
