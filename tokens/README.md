# Tokens

The source of truth for Pilotlight's design decisions, in W3C Design Tokens (DTCG) JSON.

| Folder                    | Tier      | What it holds                                                      |
| ------------------------- | --------- | ------------------------------------------------------------------ |
| `primitive/`              | Primitive | Raw values: colour palettes, space, radius, type scales            |
| `semantic/surface-*.json` | Semantic  | Colour roles (text, background, border, action, focus) per surface |
| `semantic/feedback.json`  | Semantic  | Status colours (info, success, warning, danger), same everywhere   |
| `component/` (not yet)    | Component | Component-specific decisions, added with each component            |

## Rules

- Primitives hold values. Semantic tokens only reference primitives (`{color.brand.600}`).
- Components use semantic colour tokens, never primitive colours. Space, radius, type and
  border width are used straight from the primitive scales.
- Every `surface-*.json` must define exactly the same tokens. The build checks this.
- `npm run tokens` builds the CSS and checks WCAG contrast for every surface. It fails if any
  pairing misses its target. `npm run tokens:report` prints every ratio.

## Surfaces

`data-surface="default | subtle | inverse | brand"` on any element redefines the semantic
colour tokens for everything inside it. Surfaces nest.

## Rebranding

Change `primitive/color.json` → `brand` (and `primitive/typography.json` → `font-family` for a
new typeface), run `npm run tokens`, and fix anything the contrast check reports.

## Figma (Tokens Studio)

`$themes.json` and `$metadata.json` are for Tokens Studio. They map the files to three Figma
variable collections: Primitives, Feedback, and Surface (with a mode per surface).
