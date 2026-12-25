---
name: Icon
status: alpha
summary: Shows an icon by what it means, such as close or status-warning, drawn from the project's icon set. Parley uses IBM's Carbon icons by default.
css: pl-icon
react: Icon
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=7-2
---

## When to use

- Inside components that take an icon, such as Button's `iconStart` and `iconEnd`, when one of
  the roles below fits.
- Beside text, to help people scan: a warning sign before a short message.
- On its own only when its meaning is widely understood, and then with a `label`.

## When not to use

- For an icon Parley doesn't name. Use the icon set's own package instead: with Carbon,
  `import { Add } from '@carbon/icons-react'`. Button and other components size it the same way.
- In place of words. An icon helps a label; it rarely replaces one.
- For checkbox and radio marks: those are drawn by the components themselves.

## Roles

Parley names its icons by what they mean, not what they look like. These are the roles its
own components use (`icons/contract.json`):

| Role             | Meaning                             | Used by          |
| ---------------- | ----------------------------------- | ---------------- |
| `close`          | Closes or dismisses something.      | Dialog, Alert    |
| `chevron-down`   | Opens a list below.                 | Select, Combobox |
| `menu`           | Opens a site's main menu.           | MainNav          |
| `more`           | Opens a menu of more actions.       | Menu             |
| `check`          | The chosen option.                  | Select, Combobox |
| `search`         | Something you can search.           | Combobox         |
| `go`             | Leads to another page.              | Card             |
| `external-link`  | Opens in a new tab or another site. | Link             |
| `status-info`    | Information.                        | Alert            |
| `status-success` | Something worked.                   | Alert            |
| `status-warning` | Needs attention.                    | Alert            |
| `status-danger`  | Something went wrong.               | Alert            |

## Sizes

| Size      | Use for                                                       |
| --------- | ------------------------------------------------------------- |
| `inherit` | The default. Follows the text around it, as in buttons.       |
| `sm`      | 16px. Dense UI: tables and toolbars. Uses the set's 16px art. |
| `md`      | 20px.                                                         |
| `lg`      | 24px.                                                         |

## Accessibility

- Icons are decorative by default and hidden from assistive technology. The text beside them,
  or the button's `aria-label`, carries the meaning.
- Give an icon a `label` only when it means something on its own, with no text nearby that says
  the same. It is then announced as an image with that name.
- Icons draw in the text colour, so they meet the same contrast as the text on every surface and
  follow forced-colour modes.

## Icon sets

The icon set is chosen per project in `parley.config.json` (`"iconSet": "carbon"`). Each set
in `icons/sets/` maps every role to a drawing from one library. Carbon is the default; Lucide is
there too, to show another set can replace it. `npm run tokens` builds the chosen set and fails if
any set misses a role.

- **Add a role** when a component needs a new icon: add it to `icons/contract.json`, map it in
  every set in `icons/sets/`, and add it to the Figma Icons page.
- **Add a set** with a new `icons/sets/<name>.json`. A library other than Carbon or Lucide also
  needs a loader in `scripts/build-icons.js`.

## Examples

```tsx
<Button variant="tertiary" iconStart={<Icon name="close" />} aria-label="Close panel" />

<Stack direction="row" gap={2}>
  <Icon name="status-warning" size="md" label="Warning" />
  <span>Your session ends in 5 minutes</span>
</Stack>
```

In plain HTML, serve `dist/icons.svg` (built with the CSS) and point to a role in it. Add `-sm`
to the role for the small drawing.

```html
<span class="pl-icon pl-icon--md" aria-hidden="true">
  <svg><use href="/icons.svg#pl-icon-status-warning" /></svg>
</span>

<span class="pl-icon pl-icon--md" role="img" aria-label="Warning">
  <svg aria-hidden="true"><use href="/icons.svg#pl-icon-status-warning" /></svg>
</span>
```

| Class                           | Effect                      |
| ------------------------------- | --------------------------- |
| `pl-icon`                       | Base: follows the text size |
| `pl-icon--sm` / `--md` / `--lg` | 16, 20 or 24px              |
