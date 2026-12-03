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
- **Custom properties are prefixed `--pl-`.**
- **Never hard-code values in Pilotlight CSS.** Colour, spacing, radius, border width, font size,
  weight and line height all come from tokens. Stylelint enforces this.
- Light mode only for now. Dark mode comes later as a separate setting.

## Tokens

- Source of truth: W3C-format JSON in `/tokens` (see `tokens/README.md`). Edit the JSON, then run
  `npm run tokens`. Never edit `src/styles/generated/` or `src/generated/` by hand.
- **Components use semantic colour tokens only**, e.g. `var(--pl-color-text-default)`,
  `var(--pl-color-action-primary-background)`. Never use primitive colours such as
  `--pl-color-brand-600` in component CSS.
- Space, radius, type and border widths come straight from the scales: `--pl-space-{0–20}`,
  `--pl-radius-{none|sm|md|lg|xl|full}`, `--pl-font-size-{xs…5xl}`, `--pl-font-weight-*`,
  `--pl-line-height-*`, `--pl-border-width-{thin|thick}`.
- The build fails if any colour pairing misses WCAG contrast on any surface. Fix the token
  mapping; do not lower the target.

## Surfaces

- `data-surface="default | subtle | inverse | brand"` on any element redefines the semantic
  colour tokens inside it, and sets its background and text colour. Surfaces nest.
- Every `tokens/semantic/surface-*.json` must define the same tokens.
- Component CSS must work on every surface without surface-specific selectors.

## Layout

- Text elements have no margins. Space things with `Stack` (`.pl-stack`, `.pl-stack--gap-{n}`,
  `.pl-stack--row`) or the component's own padding, never margins on children.
- Focus styles are global (`:focus-visible` in `base/_base.scss`). Do not remove outlines.

## Component pattern (set by Button, followed by every component)

Each component gets, with identical names across all of them:

1. `src/styles/components/_<name>.scss` (BEM, in `pl.components`)
2. `src/components/<Name>/<Name>.tsx` (React wrapper)
3. `src/components/<Name>/<Name>.stories.tsx`
4. A guidance file: purpose, when to use, when not to, accessibility
5. A matching Figma component with the same name and properties

## Commands

- `npm run tokens` — build tokens and check contrast (`tokens:report` prints every ratio)
- `npm run watch:tokens` — rebuild tokens on save
- `npm run storybook` — Storybook on :6006 (use the Surface toolbar to test every surface)
- `npm run playground` — prototype playground app
- `npm run build` — CSS, Storybook and playground
- `npm run lint` / `npm run typecheck` / `npm run format`

Run `npm run lint` and `npm run typecheck` before finishing any change.
