---
name: Combobox
status: alpha
summary: Lets people find one option in a long list by typing part of its name.
css: pl-combobox
react: Combobox
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=106-789
---

## When to use

- To choose one option from a list too long to scan, about 15 or more, such as a country or a colleague.
- When people already know the name of what they want.

## When not to use

- For shorter lists. Use a Select, or a RadioGroup for six options or fewer.
- When any answer is allowed. Use a TextInput: a Combobox only accepts what is in its list.
- To search a site or filter a page. A Combobox chooses a value.
- When people can choose more than one, or when the options come from a server as people type. Neither
  is built yet.

## Content

- See Field for labels, hints and errors. The label and each option's label are plain text, so they can
  be searched and read out.
- Use a placeholder that says what can be searched ("Search countries").
- Use the names people would type. Capitals and accents don't matter: "cote" finds "Côte d’Ivoire".

## Behaviour

- Names that start with what was typed come first, and the matching letters are semibold. The first
  match is highlighted, so people can type and press Enter.
- Leaving the field keeps what was typed if it is the name of an option. An empty field clears the
  choice. Anything else goes back to the last choice.
- `onValueChange` is called with the chosen value, or an empty string when the choice is cleared.
- When nothing matches, the list says so.
- Options can have an icon, a second line and groups, as in Select.

## Size

- `lg` (44px) is the default, as in Select. Use `md` or `sm` in dense places.

## Plain HTML

React only. HTML has no equivalent that can be styled, so use a native select there (see Select).

## Accessibility

- Follows the WAI-ARIA editable combobox pattern. Focus stays in the field while the arrow keys move
  through the list.
- Down and Up open the list and move through it, going round at each end. Enter chooses. Escape closes
  the list and goes back to the last choice. Tab leaves the field.
- The number of matches is announced as people type.
- Options that are disabled can be seen but not chosen, and the arrow keys skip them.
- Not yet tested by a person with a screen reader. Check it with VoiceOver and NVDA before relying on it.

## Examples

```tsx
<Combobox
  label="Country"
  placeholder="Search countries"
  name="country"
  options={[
    { value: 'france', label: 'France' },
    { value: 'germany', label: 'Germany' },
    { value: 'ghana', label: 'Ghana' },
  ]}
/>
```

```tsx
<Combobox
  label="Assign to"
  placeholder="Search people"
  options={[
    {
      label: 'Design',
      options: [{ value: 'amara', label: 'Amara Osei', description: 'Product designer' }],
    },
    {
      label: 'Engineering',
      options: [{ value: 'mei', label: 'Mei Tanaka', description: 'Front-end engineer' }],
    },
  ]}
/>
```
