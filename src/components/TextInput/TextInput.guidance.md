---
name: TextInput
status: alpha
summary: Lets people enter a single line of text, such as a name, email address or reference number.
css: pl-text-input
react: TextInput
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=29-370
---

## When to use

- For short answers that fit on one line: names, emails, phone numbers, postcodes, references.
- For a search box (`type="search"`) or a password (`type="password"`).

## When not to use

- For longer answers. Use a Textarea.
- When there is a small set of answers to choose from. Use a RadioGroup or a Select.
- To find one option in a long list. Use a Combobox.
- For yes or no. Use a Checkbox.

## Size

- `lg` (44px) is the default, the same as Select and Combobox. Use `md` or `sm` in dense places, such
  as a toolbar.
- Beside a Button, give both the same size. A Button is `md` by default, so it needs `size="lg"`.
- The input fills its container. Control its width with the layout, sized to the answer
  expected: a postcode field should be narrower than an email field.
- Text is 14px, and 16px on touchscreens, because Safari on iPhone zooms the page in on anything
  smaller.

## Types

- **Search:** `type="search"` adds a search icon, and a clear button once there is something to clear.
  See Searching.
- **Password:** `type="password"` adds a button that shows what was typed. It hides again when the form
  is submitted. Never block pasting: password managers need it.
- **Numbers:** use `inputMode="numeric"`, not `type="number"`, for numbers that aren't quantities,
  such as card or account numbers. Number inputs drop leading zeros and change when scrolled.
- **Icon:** use `icon` only when it helps people find the field faster. It is decorative, so the label
  still has to say everything.
- **Read only:** use `readOnly` for a value people can select and copy but not change. Unlike a
  disabled field, the keyboard can reach it and it is submitted with the form.

## Searching

A search is for finding things when people know part of a name or number. To choose one known value, use
a Combobox.

- Put the field, and any filters with it, in a `<search>` element, so screen reader users can jump
  to it. If a page has more than one, give each its own `aria-label`. Results go outside it.
- Say what is searched in the label: "Search orders", not "Search".
- To filter a list that is already on the page, update it as people type. To ask a server, wait for a
  pause of about 300ms, or for Enter.
- For a search that opens a page of results, use a form with `method="get"`, a `name` and a submit Button.
- Say how many results there are in an element with `role="status"` that is always on the page. Change it
  once typing pauses, so it isn't announced on every key.
- With nothing typed, show the whole list, never "no results". When nothing matches, repeat what was
  searched and suggest what to try next.
- Keep what people typed if the search fails.

## Content

- See Field for labels, hints and error messages.
- Labels are nouns in sentence case: "Email address", not "What is your email?"
- You rarely need a placeholder. Examples belong in the hint, which stays visible while people type.
- Mark whichever is rarer. If most fields are required, add "(optional)" to the labels of the others.
- Set `type` and `autoComplete` where they apply (`email`, `tel`, `postal-code`, `name`), so
  phones show the right keyboard and browsers can fill the answer in. WCAG asks for this on
  fields about the person filling in the form.

## Checking answers

TextInput shows an `error` but doesn't decide when. In the form:

- Say nothing while someone types for the first time. Check when they leave the field, if they typed
  anything.
- Once an error is showing, check as they type and clear it as soon as the answer is right.
- Check everything again on submit, and move focus to the first field with an error, using `ref`.
- Accept what people type, then tidy it up: trim spaces, and allow spaces in card and phone numbers.
- Keep what they typed when there's an error, and never silently ignore a key press.

## Accessibility

- Always has a visible label (the `label` prop is required).
- Errors are announced when they appear and again with the field, and shown with a red border and a
  message with an icon under it, not by colour alone.
- The clear and show password buttons are real buttons, reached with Tab. "Show password" is
  announced as pressed while the password is showing.
- On a touchscreen, the area you can tap around those buttons is 36px at every size.
- On a phone, the keyboard's Enter key says "Search" in a search field. Set `enterKeyHint` to change it.
- Escape clears a search. In a dialog, the first Escape clears it and the second closes the dialog.
- Avoid disabling inputs: disabled fields are skipped by keyboard users and give no reason.
- While it has focus the field takes the beak corner as well as the focus ring. A read-only field only
  has the ring.

## Examples

```tsx
<TextInput label="Email address" type="email" autoComplete="email" hint="We’ll send your receipt here" />
<TextInput label="Postcode" autoComplete="postal-code" error="Enter a real postcode" />
<TextInput label="Search orders" type="search" name="q" />
<TextInput label="Password" type="password" autoComplete="current-password" />
<TextInput label="Reference number" defaultValue="HDJ2123F" readOnly />
```

```tsx
<search>
  <form action="/orders" method="get">
    <Stack direction="row" gap={3} style={{ alignItems: 'end' }}>
      <TextInput label="Search orders" type="search" name="q" />
      <Button type="submit" variant="secondary" size="lg">
        Search
      </Button>
    </Stack>
  </form>
</search>
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="email">Email address</label>
  <input class="pl-text-input" id="email" type="email" autocomplete="email" />
</div>
```

With an icon or a button, wrap the input in `pl-text-input__wrap` and put them after it. The buttons
need your own JavaScript. The clear button hides itself while the field is empty, but only if the input
has a placeholder, even a blank one.

```html
<div class="pl-field">
  <label class="pl-field__label" for="q">Search orders</label>
  <div class="pl-text-input__wrap">
    <input
      class="pl-text-input"
      id="q"
      type="search"
      name="q"
      enterkeyhint="search"
      placeholder=" "
    />
    <span class="pl-text-input__icon" aria-hidden="true">
      <span class="pl-icon"
        ><svg><use href="/icons.svg#pl-icon-search" /></svg
      ></span>
    </span>
    <button
      class="pl-text-input__action pl-text-input__action--clear"
      type="button"
      aria-label="Clear search"
    >
      <span class="pl-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-close" /></svg
      ></span>
    </button>
  </div>
</div>
```

| Class                        | Effect                                           |
| ---------------------------- | ------------------------------------------------ |
| `pl-text-input`              | Base input (lg)                                  |
| `pl-text-input--sm` / `--md` | Size                                             |
| `pl-text-input--error`       | Error style (or `aria-invalid="true"`)           |
| `pl-text-input__wrap`        | Around the input, when it has an icon or button  |
| `pl-text-input__icon`        | Icon before the text                             |
| `pl-text-input__action`      | Button at the end. `--clear` hides it when empty |
