---
name: Alert
status: alpha
summary: Tells people something important about the page or what just happened: information, success, a warning or an error.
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

## Variants

| Variant   | Use for                                    |
| --------- | ------------------------------------------ |
| `info`    | Something people should know.              |
| `success` | Something worked.                          |
| `warning` | Something could go wrong if they carry on. |
| `danger`  | Something has gone wrong and needs fixing. |

Each alert is a solid block of the status colour holding the icon, beside the message on a tint of
the same colour. That makes it easy to spot, so use few of them.

## Content

- Lead with what happened or what to do, in a short `title`. Add detail in the body only if needed.
- Error summaries: title "There is a problem", then a list of links to each field, using the same
  words as the field's error message.

## Accessibility

- Each variant has its own icon (the `status-` roles, see Icon) and a visually hidden prefix ("Warning:"), so meaning is not
  carried by colour alone.
- Alerts present when the page loads need no role. For alerts that appear later, set
  `live="polite"` (announced when convenient) or `live="assertive"` (interrupts: errors only).
- Move focus to an error summary when a form submission fails, so it is read first.
- Use `headingLevel` when the title should be a heading, such as an error summary.
- A live alert opens out from its icon block when it appears, and its icon blinks once. With reduced motion it simply appears.
  Either way its text is there from the start, so it is announced straight away.

## Examples

```tsx
<Alert variant="success" title="Application sent" live="polite">We’ve emailed you a confirmation.</Alert>

<Alert variant="danger" title="There is a problem" headingLevel={2} tabIndex={-1}>
  <ul><li><a href="#email">Enter an email address</a></li></ul>
</Alert>
```

```html
<div class="pl-alert pl-alert--warning">
  <span class="pl-icon pl-alert__icon" aria-hidden="true"
    ><svg><use href="/icons.svg#pl-icon-status-warning" /></svg
  ></span>
  <div class="pl-alert__content">
    <p class="pl-alert__title">
      <span class="pl-visually-hidden">Warning: </span>Your session will end soon
    </p>
    <div>Save your answers to keep them.</div>
  </div>
</div>
```
