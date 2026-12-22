---
name: RadioGroup
status: alpha
summary: Lets people choose exactly one answer from a short list of options.
css: pl-radio
react: RadioGroup
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-381
---

## When to use

- For a question with one answer from a short list, roughly six options or fewer.
- When seeing the options side by side helps people choose, such as delivery speeds.
- For yes or no questions, with `inline`.

## When not to use

- When people can choose more than one. Use a CheckboxGroup.
- For long lists. Use a Select, or a Combobox for lists too long to scan.
- For an on/off setting that takes effect straight away. Use a Switch.
- For a single option. A radio can't be cleared once it's chosen: use a Checkbox.

## Content

- The legend is the question. Labels are the answers: short, parallel, and clear without reading the others.
- Put the difference first, "Express, next day", and any cost or consequence in the option's `hint`.
- Order options logically (alphabetically, by frequency, or in a natural sequence), and keep that order
  after people choose.
- Usually leave nothing selected, so people make a choice rather than accept a default. Pre-select only an
  answer that's right for most people, and never the one that costs or commits them most.
- Add an option such as "None of these" or "I don't know" if not every answer is covered. People can't
  clear their choice.

## Checking answers

RadioGroup shows an `error` but doesn't decide when. In the form:

- Check on submit, not before, and move focus to the first question with an error, using `ref`. It's the
  first radio that isn't disabled.
- Put the error on the group: no single option is at fault.
- Clear the error as soon as people choose.
- Add `required` when an answer is needed. The browser then checks it too, unless the form has `noValidate`.
- To control the value yourself, start with `value=""`, which means nothing is chosen yet.
- Don't submit the form or change page when people choose: arrow keys choose each option they pass.

## Accessibility

- Native `<input type="radio">` elements sharing a `name`, so they work without JavaScript and submit with
  the form.
- The group is one Tab stop: the chosen radio, or the first if none is. Arrow keys move and choose at the
  same time, skipping disabled options. Space chooses the radio with focus.
- Grouped in a fieldset with the question as its legend, so the question is announced.
- The 18px circle sits in a 24px target (WCAG 2.5.8). The label and the gap before it can be clicked too. On
  a touchscreen the target is 36px tall, filling the space between options.
- Errors are announced when they appear, and shown with red borders and a message with an icon, not by
  colour alone. Every radio in the group is marked `aria-invalid`.
- The selected radio is a filled disc with an open pupil, so it is not shown by colour alone.
- In high contrast mode the pupil uses the system's colours.
- Avoid disabling an option without saying why, in its hint or the group's.

## The blink

A radio is an eye. Pressing shuts the pupil to a slit, and it opens as the radio is chosen. With
reduced motion it opens at once, with no blink. It's part of Parley's character, so keep it.

## Examples

```tsx
<RadioGroup
  legend="How would you like to be contacted?"
  name="contact"
  options={[
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
  ]}
/>

<RadioGroup
  ref={delivery}
  legend="How should we deliver your order?"
  name="delivery"
  required
  error={error}
  onValueChange={() => setError(undefined)}
  options={[
    { value: 'standard', label: 'Standard', hint: '3 to 5 working days, free' },
    { value: 'express', label: 'Express', hint: 'Next working day, £6' },
  ]}
/>
```

```html
<fieldset class="pl-fieldset">
  <legend class="pl-fieldset__legend">How would you like to be contacted?</legend>
  <div class="pl-fieldset__content">
    <div class="pl-radio">
      <input class="pl-radio__input" type="radio" id="contact-email" name="contact" value="email" />
      <label class="pl-radio__label" for="contact-email">Email</label>
    </div>
    <div class="pl-radio">
      <input
        class="pl-radio__input"
        type="radio"
        id="contact-phone"
        name="contact"
        value="phone"
        aria-describedby="contact-phone-hint"
      />
      <label class="pl-radio__label" for="contact-phone">Phone</label>
      <p class="pl-radio__hint" id="contact-phone-hint">Between 9am and 5pm</p>
    </div>
  </div>
</fieldset>
```

For an error, add `aria-invalid="true"` to every radio, and the message to the fieldset, as in Fieldset.
