# Design tokens

**The JSON in this folder is the source of truth for every visual value** (colour, type, space,
shape). Figma and the code both come from it:

```
   Figma variables  ◀────────────────────────────▶  tokens/*.json
   /parley-figma-sync, either way                         │
                                  npm run tokens (automatic on commit)
                                                        ▼
                              src/styles/abstracts/*.scss, src/components/*/_*-tokens.scss
                                                        ▼
                                            parley.css ──▶ Storybook, apps
```

| Folder                           | Holds                                                             | Becomes in Figma                         |
| -------------------------------- | ----------------------------------------------------------------- | ---------------------------------------- |
| `primitive/`                     | Palettes and scales: `color.brand.600`, `space.4`, `font-size.md` | Primitives collection                    |
| `foundation/`                    | Reusable aliases: `space.md`, `font-size.md`                      | Foundation collection                    |
| `modes/<attribute>/<value>/`     | A mode: foundation overrides under `data-<attribute>="<value>"`   | A mode of the Foundation collection      |
| `semantic/feedback.json`         | Status colours, the same everywhere                               | Feedback collection                      |
| `semantic/surface-*.json`        | Colour roles, one file per surface                                | Surface collection, one mode per surface |
| `component/<name>.json`          | Every value one component uses: `button.bg.primary`               | Components collection                    |
| `themes/<name>/`                 | A theme: overrides for primitives (and foundation) only           | A mode of the Primitives collection      |
| `$themes.json`, `$metadata.json` | Tokens Studio's map of the above                                  |                                          |

How the layers relate, and the rules between them: [docs/token-architecture.md](../docs/token-architecture.md).

The files use the Design Tokens Community Group format, version 2025.10. See File format in
[docs/token-architecture.md](../docs/token-architecture.md) for how to write each kind of value.

## Changing a token

**In code:** edit the JSON and commit. The pre-commit hook runs `npm run tokens` and
`npm run ai-docs` and adds the results to the same commit. Run `npm run tokens` first to see the
result, or `npm run tokens:report` for every contrast ratio.

**From Figma:** change the variable there, then run `/parley-figma-sync` in Claude Code. It writes the new
value here, on a branch, and CI runs the contrast checks and the accessibility tests against it.
See [Keeping Figma and code in step](../figma/README.md#keeping-figma-and-code-in-step).

**What a designer might change:**

- A primitive, such as `color/brand/600`: changes everything that uses it.
- A semantic role, such as `color/action/primary/background` in a Surface mode: changes every
  primary action on that surface.
- A component token, such as `button/bg/primary`: changes only Button. Point it at another
  semantic variable, not at a primitive (the build refuses palette colours here).

**Editing generated files by hand:** the hook refuses the commit and leaves your edit in place,
so you can move the change into the JSON. CI catches it too.

## Themes

Parley has one theme, the default, so `themes/` is empty. To restyle a project, change the
base primitives in its own copy (usually through its Figma variables).

The build still supports extra themes, for a project that needs two looks in one codebase. Each
folder in `themes/` is one: a few files that override primitive (and foundation) tokens, such as
the palette, typeface and radius. Everything else is shared, so every component works in every
theme.

- **Make a theme:** add `themes/<name>/primitive/*.json` with only the tokens it changes, and add
  a mode for it to the Primitives group in `$themes.json` (or create it in Tokens Studio).
  `npm run tokens` checks contrast for it on every surface; `npm run parity` checks Tokens Studio
  knows it.
- **Use a theme for a project:** `npm run theme -- <name>`. Add `--only` to compile just that
  theme. This writes `parley.config.json` and rebuilds.
- **Use a theme for part of a page:** `data-theme="<name>"` on any element.
- In Figma, a file holds one theme: generate its token file with `npm run figma:tokens -- <theme>`.

## Names

A token's path is its name everywhere. `semantic/surface-default.json` → `color` → `action` →
`primary` → `background` is:

- `color/action/primary/background` in Figma
- `--pl-color-action-primary-background` in CSS
- `sem.$color-action-primary-background` in Sass

and `component/button.json` → `button` → `bg` → `primary` is `button/bg/primary` in Figma and
`tokens.$button-bg-primary` in Button's Sass.

**Don't rename variables in Figma.** Renaming changes the CSS and Sass names and breaks every
component that uses them. Treat a rename as a code change, done in a pull request.

## Rules the build enforces

- Every file follows the Design Tokens Community Group format.
- Every surface file defines exactly the same tokens.
- Foundation and semantic tokens reference primitives; they never hold raw values.
- Component tokens reference foundation, scale or semantic tokens. Never a raw value, a palette
  colour or another component's token.
- Text, links, focus rings, field borders and button labels meet WCAG 2.2 contrast on every
  surface. Disabled states are exempt.

## Setting up a Figma file

See [figma/README.md](../figma/README.md).

`$themes.json` and `$metadata.json` describe the whole folder for Tokens Studio's paid
multi-file GitHub sync. Parley doesn't use that route for now, but keeps them up to date
(`npm run parity` checks) so a project with a paid plan can.
