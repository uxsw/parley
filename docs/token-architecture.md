# Parley token architecture

How design decisions flow from token files to Figma and to components, and the rules between
the layers. This is the reference for people and for AI tools working on Parley itself.
(For building UI *with* Parley, see `parley.md`.)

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
Foundation        tokens/foundation/*.json     reusable aliases (space.md, font-size.md)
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
| `src/generated/tokens.json` | Flat list of every token | Storybook docs, `parley.md` |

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
| Any Parley CSS | Never `var(--pl-…)` directly, never raw colours or sizes | Stylelint |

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

## Type scales

Parley is dense by default. There are two type scales, both primitives:

| Scale | Primitive group | Base | Headings | For |
| --- | --- | --- | --- | --- |
| UI (standard) | `font-size-ui` | 14px | Fixed: 12, 13, 14, 16, 18, 21, 24, 28, 32px | Components and app screens |
| Content | `font-size-content` (+ `font-size-content-min`) | 16px | Fluid, up to 67px | Long-form and article pages |

- Components and base styles only use the foundation aliases `font-size.xs`–`5xl` (`fd.$font-size-md`).
  They point at the UI scale.
- `data-type-scale="content"` on a page or section points them at the content scale instead,
  for everything inside, controls included. `data-type-scale="ui"` switches a section back.
  This is a mode (see Modes below).
- The UI steps are hand-tuned (14 → 16 → 18 → 21…), not a ratio.
- Never use `font-size-ui` or `font-size-content` directly.
- Headings step down sharply: h1 uses `4xl` with `line-height.display` (1.1), then h2 `xl`,
  h3 `lg`, h4–h6 `md`. One big title, then section headings near body size that lean on weight,
  and on a hairline above them where they start a section, not on size.

### Fluid steps

The content scale's `xl`–`5xl` (headings, titles, display) are fluid; `xs`–`lg` are fixed.

- `font-size-content.<step>` holds the size on large screens; `font-size-content-min.<step>`
  holds the size on small screens. Both are in rem and both sync to Figma as variables.
- The build writes the step as `clamp(min, rem + vw, max)`, growing between the viewport widths
  in `parley.config.json` (`fluidType`, 360px to 1280px by default). The rem part of the
  middle term keeps text resizable with browser zoom (WCAG 1.4.4).
- Any `<group>.<step>` with a matching `<group>-min.<step>` is fluid. Give a step the same min
  and max to fix it.
- The content scale steps from a 1.2 ratio on small screens to 1.333 (a perfect fourth) on
  large, off a 16px base, rounded to whole pixels. Themes override either end like any other
  primitive.

## File format

Token files follow the [Design Tokens Community Group format](https://www.designtokens.org/tr/2025.10/format/),
version 2025.10, so other tools that support it can read them. Raw values look like this:

| Type           | Value                                                                               |
| -------------- | ----------------------------------------------------------------------------------- |
| Colour         | `{ "colorSpace": "srgb", "components": [0.8118, 0.2824, 0.1412], "hex": "#cf4824" }` |
| Size           | `{ "value": 0.25, "unit": "rem" }` (`rem` or `px`)                                  |
| Duration       | `{ "value": 120, "unit": "ms" }`                                                    |
| Font family    | `["Geist Variable", "Geist", "system-ui"]`                                          |
| Easing         | `[0.2, 0, 0, 1]`                                                                    |
| Link to a token | `"{space.md}"`                                                                     |

- **To change a colour by hand,** change `hex` and run `npm run tokens`. It stops and gives you the
  matching `components` to paste in. A see-through colour also has `alpha`, from 0 to 1.
- **The format has no `em`.** Letter spacing and `icon-size.text`, which follow the size of the text,
  are plain numbers with their meaning in `$extensions`, the format's place for a tool's own
  details. A token that links to one repeats it. Another tool sees only the number:

  ```json
  "$type": "number",
  "$value": -0.02,
  "$extensions": { "uk.co.parley": { "type": "letterSpacing", "unit": "em" } }
  ```

- A token can only link to a token of the same type.
- `scripts/token-format.js` checks the files and turns them into CSS values. Themes, modes and surfaces
  are still Parley's own folders, not the format's separate resolver files.

## Motion

Motion tokens are primitives in `tokens/primitive/motion.json`:

- `duration.beat` (60ms): a pause before a mark follows its fill
- `duration.fast` (120ms): colour changes
- `duration.base` (180ms): small movements
- `duration.slow` (240ms): a signature detail, such as a tab block sliding
- `duration.blink` (480ms): a select's eye shutting and opening again. Nothing waits for it
- `duration.unfold` (320ms): a shape changing while you watch, such as a field's beak opening
- `duration.speak` (420ms): only for something arriving to speak, like a live alert
- `duration.hold` (300ms): a pause before showing that something is on its way, so quick answers never flash
- `duration.shimmer` (1800ms): light passing once over a skeleton. Repeats while something is in progress
- `duration.wait` (800ms): one turn of a spinner. Repeats while something is in progress
- `easing.standard` for state changes, `easing.enter` for things arriving, `easing.unfold` for
  shapes changing

Each component that moves gets its own duration and easing tokens.

Reduced motion is handled in component CSS, not by a mode: colour fades stay, because nothing
moves, and anything that changes position or size (a tick growing, a switch thumb sliding, a
dialog rising) is only transitioned inside `@media (prefers-reduced-motion: no-preference)`.
Figma gets these tokens as plain values: Tokens Studio has no motion types.

## The beak

`beak.xs` to `beak.xl` (8 to 32px) in `tokens/primitive/dimension.json` are the sizes of the one deep
corner that marks what is speaking. `design-foundations.md` says what it means and where it goes. In
components it is always a token called `beak` next to the component's `radius`, applied with
`border-start-end-radius` so it flips in right-to-left languages. A theme that wants plain corners
sets the scale to its normal radius.

Button also has `radius.tip`, the square corner below its beak. It is a `radius`, not a `beak`,
because it doesn't change with size. The name says where it is: the point the beak comes down to.

## Modes

A mode remaps foundation tokens for everything inside an attribute, without touching
components or themes.

```text
tokens/modes/<attribute>/<value>/foundation/*.json   e.g. modes/type-scale/content/foundation/font-size.json
```

- It applies with `data-<attribute>="<value>"` on any element, and works inside any theme.
- Modes override foundation tokens only, and only tokens that already exist. The build checks.
- Any element with the attribute starts from the base values, so modes nest.
- Figma files are generated without modes (Figma's free plan allows one per collection), so they
  use the base values: the UI type scale. `$themes.json` keeps the Foundation modes for a paid
  Tokens Studio setup.

The content type scale is the first mode. A compact density mode would be the second.

## Themes

**Parley has one theme, the default.** A project that wants a different look changes the base
primitives in its own copy, usually through the variables in its Figma file. The wireframe and
civic themes were removed in December 2026: keeping a characterful default good in three looks
cost more than it gave.

The build still supports extra themes, for a project that needs two looks in one codebase. A
theme restyles everything by overriding **primitive and foundation tokens only**: palettes,
typefaces, radius, sizes. Semantic and component tokens are shared, so every component works in
every theme with no extra CSS.

```text
tokens/themes/<name>/primitive/*.json    e.g. a client's palette and typeface
tokens/themes/<name>/foundation/*.json   optional
```

- Theme files only override tokens that exist in the base. The build refuses new tokens, and any
  folder other than `primitive/` and `foundation/`.
- Every theme is checked for contrast on every surface, and every story is tested in every theme.
- `parley.config.json` sets the default theme (compiled onto `:root`) and, optionally, which
  themes are compiled in. `npm run theme -- <name> [--only]` changes it.
- Other themes apply with `data-theme="<name>"` on any element. An element with `data-theme`
  starts as a default surface; set `data-surface` on it or inside it as usual.
- In Figma, a file holds one theme: `npm run figma:tokens -- <theme>` writes a Tokens Studio file
  with the theme already applied (see `figma/README.md`).

### Palette and switches

The default palette is built in OKLCH, so the same step in any colour has about the same
lightness and contrast. Ramp names in the tokens are roles; the default theme fills them with:

| Token ramp | Default palette | Used for |
| --- | --- | --- |
| `neutral` | Stone, warm greys | Text, borders, backgrounds. 25 is the page paper; cards and fields on it are white. |
| `brand` | Ember (600 `#cf4824`, 700 `#b63611`) | The primary action, the signature mark (`color.signature`) and the brand surface, on 600 with white text. |
| `petrol` | Deep blue-teal | Checked controls, the selected tab, focus, tertiary buttons, info messages, the emphasised value in a chart |
| `amber` | Gold (light steps) to ochre (dark) | Warnings, warm highlights |
| `green` | Leaf | Success |
| `red` | Red, cooler than ember | Danger and errors only |
| `damson` | Plum | AI, and nothing else (agreed 28 December 2026; its semantic tokens come with the prompt field) |

A few small primitive groups are switches, so a theme can change a choice that semantic tokens make
on every surface without editing them (theme files may only override primitives):

- `color.link.on-light` / `on-dark`: link colour. Near-black in the default theme (light stone on the
  inverse surface), so the underline marks a link. A project that wants coloured links changes these
  two.
- `color.emphasis.on-light` / `on-dark`: the colours of emphasis. `strong` is the primary action
  (ember in the default theme), `selected` is checked controls and the selected tab (petrol),
  `focus` the focus ring (petrol), `text` the label of secondary actions (ink) and `text-quiet`
  the label of tertiary actions (petrol). To make actions ink again, or another colour, change
  these references and nothing else.
- `font-family.heading`: the typeface of headings, and of card and dialog titles. It points
  at `font-family.sans` (Geist) in the default theme; a project can give its headings their own
  typeface here. Alert titles stay in `sans`: they are messages at text size.
- `font-weight.heading`: the weight of headings and component titles. Semibold in the default
  theme; a project with a plainer face might use bold. Everything else is `font-weight.regular`.
  `medium` and `bold` exist but the default theme doesn't use them.
- `letter-spacing.tight` / `snug`: tracking for large headings (−0.02em) and smaller headings and
  titles (−0.01em). A project using a face that shouldn't be tightened, such as Arial or a
  monospace, sets both to 0. Figma gets them as percentages.
- `color.page.default` / `subtle`: the default surface's background. Stone 25 paper in the default
  theme; a project can make it white. Cards (`color.background.raised`) and fields are white
  sheets on it.

## Surfaces, colour schemes and density

| Attribute | Purpose | Status |
| --- | --- | --- |
| `data-theme="<theme>"` | Restyles everything inside it. See Themes. | Built |
| `data-surface="default \| subtle \| inverse \| brand"` | Contextual sections. Redefines semantic colours; nests. | Built |
| `data-color-scheme="light \| dark"` | Light and dark mode. Will swap the semantic mappings, not the surfaces. | Reserved |
| `data-type-scale="ui \| content"` | The type scale. UI (14px) is the default; content (16px, fluid headings) is for long-form pages. See Type scales. | Built |
| `data-density="compact"` | A global compact mode, only if a project needs one. See Density below. | Reserved |

Keep these separate: dark mode is a colour scheme, not a surface or a theme name.

### Data colours

`color.data.rest` and `color.data.emphasis` colour the marks of a single-series chart: bars,
lines and dots. Ordinary values recede in stone; the one that matters (the current period) is
petrol. Both meet 3:1 on every surface and in cards. Labels and values stay in text colours. A
categorical set for charts with several series comes with the secondary palette.

## Density

**Parley is dense by default:** 14px text (see Type scales) and 36px controls. The fields
TextInput, Select and Combobox are 44px, with the same 14px text. Control heights come from the `touch-size` primitive scale:

| Token | Size | Used for |
| --- | --- | --- |
| `touch-size.xs` | 24px | The switch, and the target around checkbox and radio boxes. The WCAG 2.5.8 minimum. |
| `touch-size.sm` | 28px | `size="sm"` |
| `touch-size.md` | 36px | `size="md"`, the default except on those fields |
| `touch-size.lg` | 44px | `size="lg"`, the default on those fields |
| `touch-size.xl` | 52px | Not used by components; themes with roomier controls use it |

It is a primitive scale, not foundation aliases of `space`, so a project can change it, for
example to 32, 40, 48 and 56px to suit larger body text.

Checkbox and radio boxes are drawn smaller than their target, from the `selection-control`
primitives: an 18px box with an 8px radio dot, centred in a 24px target. A project with larger text might set 24px and 10px.
Keep both even, so the dot centres on whole pixels.

**Beyond that, density is handled by component size, not a global multiplier.** Components that
need it get a `size` prop (`sm | md | lg`, matching a Figma variant property), and a denser or
roomier screen uses other sizes throughout. This is the approach Carbon, Material and Maersk take.

There is deliberately no base spacing unit that everything multiplies. Explicit steps are what
Figma holds natively, and a single multiplier breaks things that must not shrink.

**If a project needs a global compact mode** (a user setting, as in Cloudscape or SAP Fiori),
add it at the foundation tier:

- a mode (see Modes) in `tokens/modes/density/compact/` that remaps a few foundation aliases
  (`space.sm`, `space.md`) to smaller steps, switched by `data-density="compact"`. Control
  heights would first need foundation aliases of their own, since `touch-size` is a primitive.
- touch sizes never below 24px (WCAG 2.5.8)
- text, border widths, focus rings and radius unchanged
- components follow automatically, because they read sizes through their tokens

## Proposed tokens

A design proposal (`docs/proposals.md`) keeps the values it would add in
`proposals/<slug>/tokens.json`, named as they would be if promoted. `npm run tokens` turns them
into `proposals/<slug>/_tokens.scss`. Unlike component tokens they may hold raw values, which the
build lists as new values needing a token before promotion. They live outside `/tokens`, so
Tokens Studio and Figma don't see them.

## Checks

`npm run tokens` fails when:

- a semantic or foundation token holds a raw value
- a component token holds a raw value, or references a palette colour or another component
- the surfaces don't define identical token sets
- any checked colour pairing misses WCAG 2.2 contrast on any surface (`npm run tokens:report`
  lists every ratio). Component pairs are checked on the component tokens, so a change made in
  Figma is checked too.
