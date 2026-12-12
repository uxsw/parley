---
name: Switch
status: alpha
summary: Turns a single setting on or off, taking effect straight away.
css: pl-switch
react: Switch
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-507
---

## When to use

- For settings that apply immediately, with no Save button: notifications, dark mode,
  showing or hiding something.

## When not to use

- In a form that's submitted later. Use a Checkbox: people expect switches to act at once.
- For choices that aren't on or off. Use radios.

## Content

- Label the thing being switched, such as "Email notifications", not "On" or "Turn on".
- Don't change the label when the state changes: the switch itself shows on or off.

## Accessibility

- A native checkbox with `role="switch"`, announced as "switch, on" or "off". Works without
  JavaScript and toggles with the Space key.
- The thumb moves and the track changes colour, so state is not shown by colour alone.
- The thumb is an eye: its pupil looks towards the side the switch is set to, so on and off differ by
  more than colour. It blinks when pressed. The movement is skipped for people who prefer reduced
  motion.
- If switching something has a visible effect elsewhere on the page, consider announcing it.

## Examples

```tsx
<Switch label="Email notifications" checked={on} onChange={(e) => setOn(e.target.checked)} />
```

```html
<div class="pl-switch">
  <input class="pl-switch__input" type="checkbox" role="switch" id="notifications" />
  <label class="pl-switch__label" for="notifications">Email notifications</label>
</div>
```
