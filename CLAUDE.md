# Pilotlight — guidance for AI assistants

Pilotlight is an AI-enabled design system where design (Figma), code and docs stay in parity.
Full plan: `docs/Pilotlight — design system outline.md`. Read it before structural changes.

## Hard rules

- **CSS is Sass compiled to one file**: `src/styles/pilotlight.scss` → `dist/pilotlight.css`.
  No Tailwind, no CSS Modules, no CSS-in-JS, no inline styles in components.
- **Class names are prefixed BEM**: `pl-block`, `pl-block__element`, `pl-block--modifier`.
  Stylelint enforces this.
- **Every rule sits in a cascade layer** declared in `src/styles/_layers.scss`
  (`pl.reset`, `pl.tokens`, `pl.base`, `pl.layout`, `pl.components`, `pl.utilities`).
  Component styles go in `@layer pl.components`.
- **Custom properties are prefixed `--pl-`.** Use tokens, never hard-coded colour, spacing,
  radius or type values in component styles. (Tokens arrive in the Foundations phase.)
- **Tokens are code-first**: W3C-format JSON in `/tokens`, built by Style Dictionary.
  Never edit generated token output by hand.
- **React components are thin wrappers** that apply `pl-` classes. Radix provides behaviour
  for interactive components (Checkbox, Radio group, Switch, Select, Tabs, Dialog).
- **Accessibility: WCAG 2.2 AA minimum.** Visual style is neutral, not GOV.UK or NHS.
- Light mode only for now. Surfaces are themed with `data-surface`.

## Component pattern (set by Button, followed by every component)

Each component gets, with identical names across all of them:

1. `src/styles/components/_<name>.scss` (BEM, in `pl.components`)
2. `src/components/<Name>/<Name>.tsx` (React wrapper)
3. `src/components/<Name>/<Name>.stories.tsx`
4. A guidance file: purpose, when to use, when not to, accessibility
5. A matching Figma component with the same name and properties

## Commands

- `npm run storybook` — Storybook on :6006
- `npm run playground` — prototype playground app
- `npm run build` — CSS, Storybook and playground
- `npm run lint` / `npm run typecheck` / `npm run format`

Run `npm run lint` and `npm run typecheck` before finishing any change.
