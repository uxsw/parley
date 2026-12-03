# Pilotlight token architecture

How design decisions flow from token files to Figma and to components, and the rules between
the layers. This is the reference for people and for AI tools working on Pilotlight itself.
(For building UI *with* Pilotlight, see `pilotlight.md`.)

## Principles

- **Components consume intent, not values.** A button uses "primary button background", never
  `#2963d6` or "brand 600".
- **One source of truth.** Every value lives in the JSON in `/tokens`. Figma variables and the
  Sass are generated from it, so they cannot drift.
- **Explicit over derived.** Every colour is an explicit token. No `oklch(from …)` or
  `color-mix()` hover states: the build can't contrast-check them and Figma can't hold them.
- **Components are surface-agnostic.** Colours resolve against the nearest `data-surface`, so
  component CSS never mentions surfaces.

## Layers

```text
Primitives        tokens/primitive/*.json      palettes and scales (brand.600, space.4)
↓
Foundation        tokens/foundation/*.json     reusable aliases (space.md, touch-size.default)
↓
Semantic          tokens/semantic/*.json       colour roles per surface (color.action.primary.background)
↓
Component         tokens/component/<name>.json every value one component uses (button.bg.primary)
↓
Component CSS     src/components/<Name>/_<name>.scss
```

The build (`npm run tokens`, `scripts/build-tokens.js`) turns them into:

| Output | What it is | Used by |
| --- | --- | --- |
| `src/styles/abstracts/_vars.scss` | CSS custom properties (`--pl-…`), one block per surface | The compiled CSS (runtime layer) |
| `src/styles/abstracts/_foundation.scss` | Sass aliases for every non-colour token: `fd.$space-md` | Base styles, layout, plain HTML authors |
| `src/styles/abstracts/_semantic.scss` | Sass aliases for semantic colours: `sem.$color-text-default` | Base styles, layout |
| `src/styles/abstracts/_scales.scss` | Sass maps of the scales | Loops that generate modifiers |
| `src/components/<Name>/_<name>-tokens.scss` | Sass aliases for one component: `tokens.$button-bg-primary` | That component only |
| `src/generated/tokens.json` | Flat list of every token | Storybook docs, `pilotlight.md` |

Every alias is a reference such as `var(--pl-color-action-primary-background)`, resolved in the
browser. That is what lets one compiled stylesheet work on every surface.

## Dependency rules

The build, Stylelint and `npm run parity` enforce these.

| Layer | May reference | Enforced by |
| --- | --- | --- |
| Primitive | Raw values only | (by definition) |
| Foundation | Primitives | build |
| Semantic | Primitives | build |
| Component tokens | Foundation, non-colour scales, semantic colours. Never palette colours, raw values or other components. | build |
| Component CSS | Its own `_<name>-tokens.scss` only | parity |
| Layout and base CSS | `fd.`, `sem.`, `scales.` | Stylelint |
| Any Pilotlight CSS | Never `var(--pl-…)` directly, never raw colours or sizes | Stylelint |

## Components

```scss
// src/components/Button/_button.scss
@use 'button-tokens' as tokens;

.pl-button {
  --_button-bg: #{tokens.$button-bg-primary};   // private property, set from a token
  background-color: var(--_button-bg);          // the base rule reads private properties

  &:hover { … }                                 // states nest inside the block
}

.pl-button--secondary {                         // modifiers are full class names, never &--
  --_button-bg: #{tokens.$button-bg-secondary}; // variants only change private properties
}
```

- Every block, element and modifier is a full class name so it can be searched for; only states,
  pseudo-elements and media queries are nested (see `CLAUDE.md`).
- Private properties start with `--_<component>-` and are never used outside the component.
- Public custom properties start with `--pl-` and only come from the token build.
- To give a component a new value, add it to `tokens/component/<name>.json` (referencing a
  foundation or semantic token), run `npm run tokens`, then use it from `tokens.`.
- If a component needs a colour role that doesn't exist, add it to every
  `tokens/semantic/surface-*.json` and add a contrast pair in `scripts/build-tokens.js`.

## Surfaces, colour schemes and density

| Attribute | Purpose | Status |
| --- | --- | --- |
| `data-surface="default \| subtle \| inverse \| brand"` | Contextual sections. Redefines semantic colours; nests. | Built |
| `data-color-scheme="light \| dark"` | Light and dark mode. Will swap the semantic mappings, not the surfaces. | Reserved |
| `data-density="compact"` | A global compact mode, only if a project needs one. See Density below. | Reserved |

Keep these separate: dark mode is a colour scheme, not a surface or a theme name.

## Density

**Density is handled by component size, not a global multiplier.** Components that need it get
a `size` prop (`sm | md | lg`, matching a Figma variant property), and a dense screen uses the
smaller sizes throughout. This is the approach Carbon, Material and Maersk take.

There is deliberately no base spacing unit that everything multiplies. Explicit steps are what
Figma holds natively, and a single multiplier breaks things that must not shrink.

**If a project needs a global compact mode** (a user setting, as in Cloudscape or SAP Fiori),
add it at the foundation tier:

- a Compact mode on the Foundation collection that remaps a few aliases (`space.sm`,
  `space.md`, `touch-size.*`) to smaller steps, switched by `data-density="compact"`
- touch sizes never below 24px (WCAG 2.5.8)
- text, border widths, focus rings and radius unchanged
- components follow automatically, because they read sizes through their tokens

## Checks

`npm run tokens` fails when:

- a semantic or foundation token holds a raw value
- a component token holds a raw value, or references a palette colour or another component
- the surfaces don't define identical token sets
- any checked colour pairing misses WCAG 2.2 contrast on any surface (`npm run tokens:report`
  lists every ratio). Component pairs are checked on the component tokens, so a change made in
  Figma is checked too.
