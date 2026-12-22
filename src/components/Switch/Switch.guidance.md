---
name: Switch
status: alpha
summary: Turns a single setting on or off, taking effect straight away.
css: pl-switch
react: Switch
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-507
---

## When to use

- For settings that apply immediately, with no Save button: notifications, a public profile, showing or
  hiding something.
- For exactly two states, on and off, that people can easily change back.

## When not to use

- In a form that's submitted later. Use a Checkbox: people expect switches to act at once.
- For choices that aren't on or off, such as public, private and unlisted. Use a RadioGroup or a Select.
- When some, but not all, of a set can be on. Use a Checkbox, which has `indeterminate`.
- To do something once, such as export or delete. Use a Button.

## Content

- Label the thing being switched, such as "Email notifications", not "On" or "Turn on". Use sentence
  case, with no full stop or question mark.
- Don't change the label when the state changes, or write "On" and "Off" beside it: the switch itself
  shows which it is.
- Put any consequence in the `hint`, in one sentence: "Anyone can find your workspace by name".
- A label can hold a link, such as to a privacy notice. Open it in a new tab, so people don't lose their place.

## Saving changes

A switch applies before anyone confirms it, so the change can still fail. Switch shows an `error` but
doesn't decide when:

- Move it at once, and save in the background. Don't disable it while it saves: that loses keyboard focus.
- If saving fails, put it back and say what is true now, and what to do: "Email notifications are still
  off. Check your connection and try again".
- Clear the error the next time people use the switch.
- If a change is hard to undo, such as making something private public, confirm it in a Dialog first.

## Groups of switches

- Put related switches in a Fieldset, so the legend says what they have in common: "Email me about".
- Each one works on its own. Changing one shouldn't change another, unless the page says so and shows it
  happening.
- Don't mix switches with fields that wait for a Save button. Give them a section of their own.

## Accessibility

- A native checkbox with `role="switch"`, announced as "switch, on" or "off". Works without
  JavaScript.
- Each switch is its own Tab stop, and Space turns it on or off. Enter doesn't, as on any checkbox.
- The 40 by 24px track meets WCAG 2.5.8. The label and the gap before it can be clicked too. On a
  touchscreen the target is 36px tall, filling the space between switches.
- The thumb moves and its pupil looks towards the side the switch is set to, so on and off differ by more
  than colour.
- On is towards the end of the line: right in English, left in right-to-left languages.
- An error is announced when it appears and again with the switch, and shown with an icon, not by colour
  alone. It isn't marked `aria-invalid`, because the switch is back at a value that works.
- In high contrast mode the track, thumb and pupil use the system's colours.
- Avoid disabling it without saying why, in its hint. There is no read-only switch: browsers ignore
  `readonly` on one.
- If switching something has a visible effect elsewhere on the page, consider announcing it.

## The blink

The thumb is an eye. Pressing shuts its pupil to a slit, and it opens again as it looks across. With
reduced motion it moves at once, with no blink. It's part of Parley's character, so keep it.

## Examples

```tsx
<Switch label="Email notifications" checked={on} onChange={(e) => setOn(e.target.checked)} />

<Fieldset legend="Email me about">
  <Switch label="Replies to my comments" defaultChecked />
  <Switch label="Product news" hint="About once a month" />
</Fieldset>
```

Putting it back when a change can't be saved:

```tsx
const saved = useRef(initial);
const [on, setOn] = useState(initial);
const [error, setError] = useState<string>();

const change = async (next: boolean) => {
  setOn(next);
  setError(undefined);
  try {
    await save(next);
    saved.current = next;
  } catch {
    setOn(saved.current);
    setError(`Email notifications are still ${saved.current ? 'on' : 'off'}. Try again`);
  }
};

<Switch
  label="Email notifications"
  checked={on}
  error={error}
  onChange={(e) => change(e.target.checked)}
/>;
```

```html
<div class="pl-switch">
  <input class="pl-switch__input" type="checkbox" role="switch" id="notifications" />
  <label class="pl-switch__label" for="notifications">Email notifications</label>
</div>
```

With an error:

```html
<div class="pl-switch">
  <input
    class="pl-switch__input"
    type="checkbox"
    role="switch"
    id="notifications"
    aria-describedby="notifications-error"
  />
  <label class="pl-switch__label" for="notifications">Email notifications</label>
  <div class="pl-switch__live" aria-live="polite">
    <p class="pl-switch__error" id="notifications-error">
      <span class="pl-icon pl-switch__error-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-status-danger" /></svg
      ></span>
      <span
        ><span class="pl-visually-hidden">Error: </span>Email notifications are still off. Try
        again</span
      >
    </p>
  </div>
</div>
```
