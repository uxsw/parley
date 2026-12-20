---
name: Select
status: alpha
summary: Lets people choose one option from a list that's too long for radios.
css: pl-select
react: Select
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=32-442
---

## When to use

- To choose one option from a list of about seven to 15, such as a month or a time zone.

## When not to use

- For six options or fewer. Use a RadioGroup: every option is visible without opening anything.
- When people can choose more than one. Use a CheckboxGroup.
- For lists too long to scan, such as every country in the world. Use a Combobox, so people can type.
- For a menu of actions. Select is for answering a question, not for doing something.

## Content

- See Field for labels, hints and errors.
- Use a placeholder that says what to do ("Choose a country"), not an option that looks like an
  answer.
- Order options logically: alphabetically, or most common first.

## Options

- **Icon:** shown in the list and in the closed field. Use one only when it helps people find an
  option faster, and give one to every option or to none.
- **Second line (`description`):** a few words that help people choose between options. It shows in the
  list but not in the closed field, so never put anything there that people need afterwards.
- **Groups:** give `options` a list of groups, each with a `label` and its own `options`, when a list
  has natural sections. Two options don't need a group.

## Size

- `lg` (44px) is the default. Use `md` or `sm` in dense places, such as a toolbar.
- TextInput and Textarea are still 36px by default. Set `size="lg"` on a TextInput beside a Select.

## Plain HTML

Use a native `<select>` with `pl-select pl-select--native`, wrapped in `pl-select__wrap`, with the
`chevron-down` icon in a `pl-select__eye` after it. It needs no JavaScript.

- Start with `<button><selectedcontent></selectedcontent></button>`, so browsers that support it can
  show the list in Parley's style. Others ignore it and show their own list. So do phones and
  tablets, where the built-in picker is easier to use.
- For a group, give `<optgroup>` both a `label` and a `<legend>` with the same text. Browsers with
  their own list use the first, and Parley's uses the second.
- For a second line, see the Plain HTML story. Put a visually hidden full stop after the label, because
  browsers with their own list run the two lines together.

## Accessibility

- React: Radix Select gives full keyboard support (arrows, typing to jump, Enter, Escape). The field is
  announced as a combobox with its label, hint and error, and focus returns to it when the list closes.
- Plain HTML: a native `<select>` is accessible by default.
- The second line is read out as a description of its option. Icons are decorative and silent.
- The field has no outline, and its fill is faint. Its label, text and arrow identify it, and they
  all meet contrast. In forced colours it gets an outline.
- The eye blinks as the list opens and closes. With reduced motion, its colour and arrow change at
  once. The list never waits for it.
- The option list opens on the field's surface, so it matches inverse or brand sections.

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

```tsx
<Select
  label="Time zone"
  defaultValue="london"
  options={[
    { label: 'Americas', options: [{ value: 'pacific', label: 'Pacific Time' }] },
    { label: 'Europe', options: [{ value: 'london', label: 'London', description: 'GMT' }] },
  ]}
/>
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="country">Where do you live?</label>
  <div class="pl-select__wrap">
    <select class="pl-select pl-select--native" id="country" name="country">
      <button><selectedcontent></selectedcontent></button>
      <option value="" disabled selected hidden>Choose a country</option>
      <option value="england">England</option>
      <option value="wales">Wales</option>
    </select>
    <span class="pl-select__eye" aria-hidden="true">
      <span class="pl-icon"
        ><svg><use href="/icons.svg#pl-icon-chevron-down" /></svg
      ></span>
    </span>
  </div>
</div>
```
