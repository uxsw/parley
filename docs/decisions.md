# Decisions

A running log of decisions on design proposals (see `docs/proposals.md`). Each proposal's code is
deleted once it's decided, so this is where the reasoning lives on, including for rejected
ideas, so they aren't explored again blind.

Newest first. One entry per proposal:

```md
## <Proposal title> (<yyyy-mm-dd>)

- **Question:** the question the proposal asked
- **Outcome:** Replace | Variant | New component | Reject
- **Why:** a few sentences
- **Changed:** what was added or changed in the system, with links (or "nothing")
- **Figma:** link to the frame or branch
```

## Button danger variant (2026-12-08)

- **Question:** Should Button have a danger variant for the button that confirms a destructive
  action?
- **Outcome:** Variant.
- **Why:** The specimen critiques found that the confirm in a destructive dialog looked exactly
  like the happy path, an ink primary, so only the words told them apart. A solid red fill is the
  clearest warning. It stays rare because the trigger that opens the dialog is neutral; only the
  confirm is red. Red and ember are different hues with different jobs (danger and errors;
  the signature), so they don't compete. There is no red tertiary.
- **Changed:** `color.action.danger.{background, background-hover, text}` on every surface (red
  700 and 600 with a white label on light surfaces); `button.bg.danger`, `bg.danger-hover`,
  `fg.danger` and `border.danger`; four contrast pairs; `variant="danger"` and
  `pl-button--danger`; Danger and "Confirming a destructive action" stories; a Destructive
  actions section in the guidance; the `button-danger-confirm` prompt test. The Dashboard
  specimen's "Cancel build" uses it. `proposals/button-danger/` is deleted.
- **Figma:** not drawn yet. The Button component needs a `danger` variant bound to
  `button/bg/danger`, `button/fg/danger` and `button/border/danger`.

## Field errors below the control (2026-12-08)

- **Question:** Should field and group errors keep the pattern of a bold message above the
  control, a 2px red border and a red bar beside groups?
- **Outcome:** Replace. Decided in the default-theme review rather than through a proposal folder,
  after a critique found the old pattern read as the GOV.UK Design System, which the outline
  rules out.
- **Why:** Under the control is where Linear, Stripe and most product tools put it, next to what
  it describes; `aria-describedby` reads it with the control either way. A small, regular-weight
  message with an icon is calmer and sharper. The icon and the message text mean the error is not
  shown by colour alone, so the thicker border and the bar are no longer needed, and nothing
  shifts when an error appears.
- **Changed:** Field and Fieldset render the error after the control with the `status-danger`
  icon; `field` and `fieldset` error tokens (size, weight, gap); the `border-width-error` tokens
  on TextInput, Textarea and Select, and Fieldset's bar tokens and `pl-fieldset--error`, are
  removed. Guidance updated.
- **Figma:** the Field component needs updating to match.

## Icon set (2026-12-07)

- **Question:** Should Pilotlight name its icons by role, so each project can choose its icon
  set, with Lucide as the default?
- **Outcome:** New component, with Carbon as the default set instead of Lucide.
- **Why:** Naming icons by role lets a project change its icons the way a theme changes its fonts
  and colours, without touching components. Carbon was chosen over Lucide: its filled icons are
  more compact and sharper at 14px, and they come from the same family as IBM Plex. Lucide stays
  as a second set, to keep proving the contract works with another library.
- **Open questions, as decided:**
  - Optical size: not needed with one set in use. Revisit if a project switches sets.
  - Where the set is chosen: `pilotlight.config.json` (`iconSet`), for the whole project.
  - Loading: React draws each icon inline from `src/generated/icons.json`, so nothing needs
    serving. Plain HTML uses the `dist/icons.svg` sprite.
  - The contract's size: only the 8 roles components use. Product icons come from the set's own
    package (`@carbon/icons-react`).
  - Checkbox and radio marks: left in CSS.
- **Changed:** `icons/` (contract and sets), `scripts/build-icons.js` (run by `npm run tokens`),
  `src/components/Icon/`, icon-size primitives and `tokens/component/icon.json`, a Button
  icon-size token, and Alert, Dialog, Link and Select now draw with `<Icon>`. The native select's
  chevron is an Icon after the `<select>` instead of a CSS mask.
- **Figma:** the Icons page, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Pilotlight?node-id=7-2
