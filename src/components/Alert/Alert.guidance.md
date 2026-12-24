---
name: Alert
status: alpha
summary: Tells people something important about the page or what just happened, whether it's information, success, a warning or an error.
css: pl-alert
react: Alert
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-178
---

## When to use

- To confirm something worked (`success`), warn about consequences (`warning`), report a problem
  (`danger`), or point out something people need to know (`info`).
- As an error summary at the top of a form, linking to each field with a problem.

## When not to use

- For content that's always relevant. Make it part of the page instead.
- Several at once. If everything is highlighted, nothing is.
- For small, inline field errors. Field handles those.
- For something people must answer before they carry on. Use a Dialog.

## Variants

| Variant   | Use for                                    |
| --------- | ------------------------------------------ |
| `info`    | Something people should know.              |
| `success` | Something worked.                          |
| `warning` | Something could go wrong if they carry on. |
| `danger`  | Something has gone wrong and needs fixing. |

Each alert is a light tint of the status colour, with a darker icon and text on it. All four corners are
8px, and there is no outline.

## Action

- Use `action` for the one thing that deals with the message: "Upgrade plan", not "Learn about plans".
- Use a small secondary Button (`variant="secondary" size="sm"`), or a Link. One only: a second choice
  makes the message a decision, which belongs in a Dialog or on a page.
- It sits beside the message, and moves underneath when there isn't room.

## Dismissing

- Give an alert `onDismiss` when people can safely ignore it, such as news about a feature.
- Leave it off while something is broken or needs fixing, such as a failed payment. People could hide
  the message and forget the problem.
- An alert describes something that is still true, so it never disappears on a timer. Remove it when
  the problem is solved.
- Remember which message was dismissed, not that "an alert" was. Otherwise the next one is hidden too.

## Content

- Lead with what happened or what to do, in a short `title`. Add detail in the body only if needed.
- Error summaries: title "There is a problem", then a list of links to each field, using the same
  words as the field's error message.
- Name the thing: "Your card ending 4242 was declined", not "Something went wrong".
- Show one alert at a time. If several things are true, show the most serious.

## Accessibility

- Each variant has its own icon (the `status-` roles, see Icon) and a visually hidden prefix ("Warning:"), so meaning is not
  carried by colour alone.
- Alerts present when the page loads need no role. For alerts that appear later, set
  `live="polite"` (announced when convenient) or `live="assertive"` (interrupts: errors only).
- Move focus to an error summary when a form submission fails, so it is read first. Give the alert a `ref`
  and `tabIndex={-1}`, and call `focus()` on every failed attempt.
- Do the same when an alert replaces the form that was submitted, because the focused button goes with it.
- Leave `live` off an alert that takes focus, or it can be read twice.
- Use `headingLevel` when the title should be a heading, such as an error summary.
- The dismiss button is a real button, 28px across and labelled "Dismiss". Change its label with
  `dismissLabel` if that isn't clear enough.
- When an alert is dismissed, the focused button goes with it. In `onDismiss`, move focus to what comes
  next, such as the heading below it (give the heading `tabIndex={-1}`).
- A dismissed alert fades and closes up before `onDismiss` is called. With reduced motion it only fades.
- In forced colours the alert gets an outline, because its tint is lost.
- A live alert opens out from its icon when it appears, and its icon blinks once. With reduced motion it simply appears.
  Either way its text is there from the start, so it is announced straight away.

## Examples

```tsx
<Alert variant="success" title="Application sent" live="polite">We’ve emailed you a confirmation.</Alert>

<Alert
  variant="warning"
  action={<Button href="/plans" variant="secondary" size="sm">Upgrade plan</Button>}
>
  Your trial ends in 3 days.
</Alert>

<Alert
  onDismiss={() => {
    setDismissed(true);
    headingRef.current?.focus();
  }}
>
  You can now export reports as spreadsheets.
</Alert>

// summary is a useRef. Call summary.current?.focus() after each failed submit
<Alert ref={summary} variant="danger" title="There is a problem" headingLevel={2} tabIndex={-1}>
  <ul><li><a href="#email">Enter an email address</a></li></ul>
</Alert>
```

```html
<div class="pl-alert pl-alert--warning" data-surface="default">
  <span class="pl-icon pl-alert__icon" aria-hidden="true"
    ><svg><use href="/icons.svg#pl-icon-status-warning" /></svg
  ></span>
  <div class="pl-alert__body">
    <div class="pl-alert__content">
      <p class="pl-alert__title">
        <span class="pl-visually-hidden">Warning: </span>Your session will end soon
      </p>
      <div>Save your answers to keep them.</div>
    </div>
    <div class="pl-alert__action">
      <button type="button" class="pl-button pl-button--secondary pl-button--sm">
        Stay signed in
      </button>
    </div>
  </div>
  <div class="pl-alert__end">
    <button type="button" class="pl-alert__dismiss" aria-label="Dismiss">
      <span class="pl-icon" aria-hidden="true"
        ><svg><use href="/icons.svg#pl-icon-close" /></svg
      ></span>
    </button>
  </div>
</div>
```

In plain HTML, keep `data-surface="default"`: the tint is light on every surface, so anything inside it needs
the light surface's colours. Leave out `pl-alert__action` and `pl-alert__end` if you don't need them. Your
own script removes the alert; set `data-closing` on it first to play the fade.
