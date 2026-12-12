---
name: Select
status: alpha
summary: Lets people choose one option from a list that's too long for radios.
css: pl-select
react: Select
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=32-442
---

## When to use

- To choose one option from a list of more than about six, such as a country or a month.

## When not to use

- For six options or fewer. Use a RadioGroup: every option is visible without opening anything.
- When people can choose more than one. Use a CheckboxGroup.
- For very long lists people would rather type, such as every country in the world. A searchable
  combobox (not built yet) works better.

## Content

- See Field for labels, hints and errors.
- Use a placeholder that says what to do ("Choose a country"), not an option that looks like an
  answer.
- Order options logically: alphabetically, or most common first.

## Plain HTML

React uses Radix Select for a fully styled option list. In plain HTML, use a native `<select>`
with the same class, wrapped in `pl-select__wrap` with the `chevron-down` icon after it (see Icon). It looks the same closed;
the open list is the browser's own.

## Accessibility

- React: Radix Select gives full keyboard support (arrows, typing to jump, Escape) and is
  announced as a combobox with its label, hint and error.
- The option list opens on the trigger's surface, so it matches inverse or brand sections.
- Plain HTML: a native `<select>` is accessible by default.
- While it has focus or is open the field takes the beak corner, and the arrow turns over when
  the list is open.

## Examples

```tsx
<Select
  label="Where do you live?"
  placeholder="Choose a country"
  name="country"
  options={[
    { value: 'england', label: 'England' },
    { value: 'wales', label: 'Wales' },
  ]}
/>
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="country">Where do you live?</label>
  <div class="pl-select__wrap">
    <select class="pl-select" id="country" name="country">
      <option value="england">England</option>
      <option value="wales">Wales</option>
    </select>
    <span class="pl-icon" aria-hidden="true"
      ><svg><use href="/icons.svg#pl-icon-chevron-down" /></svg
    ></span>
  </div>
</div>
```
