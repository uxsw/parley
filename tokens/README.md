# Design tokens

**The JSON in this folder is the source of truth for every visual value** (colour, type, space,
shape). Figma and the code both come from it:

```
                    Tokens Studio (push / pull)
   Figma variables  ◀──────────────────────────▶  tokens/*.json
                                                        │
                                  npm run tokens (automatic on commit)
                                                        ▼
                              src/styles/abstracts/*.scss, src/components/*/_*-tokens.scss
                                                        ▼
                                            pilotlight.css ──▶ Storybook, apps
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

## Changing a token

**In code:** edit the JSON and commit. The pre-commit hook runs `npm run tokens` and
`npm run ai-docs` and adds the results to the same commit. Run `npm run tokens` first to see the
result, or `npm run tokens:report` for every contrast ratio.

**In Figma:** change the variable through Tokens Studio and push to the repo, on a branch with a
pull request. Tokens Studio commits on GitHub, so the hook doesn't run: CI fails until someone
runs `npm run tokens` on the branch and commits the result. That commit is the review point for
the design change. Either way, CI then runs the contrast checks and the accessibility tests
against the new values.

**What a designer can change from Figma:**

- A primitive, such as `color/brand/600`: changes everything that uses it.
- A semantic role, such as `color/action/primary/background` in a Surface mode: changes every
  primary action on that surface.
- A component token, such as `button/bg/primary`: changes only Button. Point it at another
  semantic variable, not at a primitive (the build refuses palette colours here).

**Editing generated files by hand:** the hook refuses the commit and leaves your edit in place,
so you can move the change into the JSON. CI catches it too.

## Themes

Each folder in `themes/` is a theme: a few files that override primitive (and foundation)
tokens, such as the palette, typeface and radius. Everything else is shared, so every component
works in every theme.

- **Use a theme for a project:** `npm run theme -- wireframe`. Add `--only` to compile just that
  theme. This writes `pilotlight.config.json` and rebuilds.
- **Use a theme for part of a page:** `data-theme="wireframe"` on any element.
- **Compare themes:** use the Theme switcher in the Storybook toolbar.
- **Make a theme:** copy `themes/wireframe/`, change the values, and add a mode for it to the
  Primitives group in `$themes.json` (or create it in Tokens Studio). `npm run tokens` checks
  contrast for the new theme on every surface; `npm run parity` checks Tokens Studio knows it.
- In Figma, switch the Primitives collection's mode to see a file in another theme.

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

- Every surface file defines exactly the same tokens.
- Foundation and semantic tokens reference primitives; they never hold raw values.
- Component tokens reference foundation, scale or semantic tokens. Never a raw value, a palette
  colour or another component's token.
- Text, links, focus rings, field borders and button labels meet WCAG 2.2 contrast on every
  surface. Disabled states are exempt.

## Setting up Tokens Studio in Figma

1. In the Figma file, open the **Tokens Studio for Figma** plugin.
2. In the plugin settings, set the token format to **W3C DTCG**.
3. Add a **GitHub sync provider**: repository `uxsw/pilotlight`, branch `main`, file path
   `tokens` (the folder). You'll need a fine-grained personal access token with Contents read and
   write access on this repository.
4. Pull. You should see the sets listed in `$metadata.json` and the themes from `$themes.json`.
5. Open **Styles & Variables → Export to Figma**, choose themes, and export. You should get
   Primitives, Foundation, Feedback, Surface (four modes) and Components collections.
6. Build components using **component** variables (`button/…`) where the component has them, and
   semantic variables otherwise. Never bind a component to a primitive.
7. For changes, work on a branch: Tokens Studio can create one when you push.

Menu names move around between plugin versions. If a step doesn't match what you see, the
important parts are DTCG format, folder sync, and exporting themes as variables.

**Not yet tested end to end.** The Components collection relies on Figma aliasing variables
across collections (Components → Surface). If Tokens Studio exports those as plain values instead
of aliases, tell Claude and we'll adjust `$themes.json`.
