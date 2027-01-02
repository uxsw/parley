# Make Parley your own

Steps 1 to 3 give you a copy of Parley with your project's look and name. Leave the rest until you
need them.

Run the commands in a terminal, in the project's folder. If you use Claude Code, you can ask it to
do a step for you: "Follow step 2 of docs/rebranding.md with this brand colour."

## 1. Take a copy

1. On Parley's GitHub page, choose **Use this template → Create a new repository**. If that button
   isn't there, the template isn't switched on yet: ask Parley's owner.
2. Download your new repository to your computer.
3. Install it and open Storybook:

   ```bash
   npm install
   npm run storybook
   ```

Keep Storybook open while you work. After changing a token, run `npm run tokens` and the components
update. Restart Storybook to see changes to its own sidebar, such as the logo.

## 2. Change the look

Components take their look from these files, so you don't edit any components to rebrand. **Change
the values but keep the names.** The code and Figma both use the names, so `petrol` is still called
`petrol` even if you make it green.

### Colours: `tokens/primitive/color.json`

| Palette | What it colours | In Parley |
| --- | --- | --- |
| `brand` | The main button, the brand surface | Ember, an orange red |
| `petrol` | Anything chosen, such as selected tabs and ticked boxes, plus focus and quiet buttons | Blue-green |
| `neutral` | Text, borders, backgrounds | Warm greys |
| `red`, `amber`, `green` | Errors, warnings, success | Usually leave these alone |

Each palette runs from 50 (lightest) to 950 (darkest). Replace every step, because hover states and
dark backgrounds use the others. If each new step is about as light or dark as the old one, contrast
should still pass.

Then check it:

```bash
npm run tokens
```

This checks every colour pairing, on every surface, for contrast. If any fail, it stops and lists them. A pale brand
colour such as yellow will fail at step 600, because white text sits on that step. Put the pale shade
at a lighter step and use a darker one for 600.

If your brand only has one colour, fill `petrol` with greys or a quieter version of it. Avoid red in
either palette, because people will read it as an error.

### A different choice, not only a different colour

The palettes say which colours you have. The files in `tokens/semantic/` say what each one is for, so
change those to make a different choice. For example, to make the main button black and keep `brand` for
the logo and the brand surface:

1. Open `tokens/semantic/surface-default.json` and find `action`, then `primary`.
2. Change `background` from `{color.brand.600}` to `{color.neutral.950}`, and `background-hover` to
   `{color.neutral.800}`.
3. Do the same in `surface-subtle.json`. In `surface-inverse.json`, which is dark, choose light steps and a
   dark `text`. The brand surface has a white button already.
   The send button in PromptField has colours of its own, under `ai`, then `send`.
4. Run `npm run tokens`. It stops if any pairing is too low in contrast.

There are four surface files because a page can have light, dark and brand sections. Each one must define
the same names.

### Type: `tokens/primitive/typography.json`

1. Install the font. Most open fonts are on [Fontsource](https://fontsource.org), for example
   `npm install @fontsource-variable/inter`.
2. Put its name first in `font-family.sans`, such as `'Inter Variable'`.
3. Replace the `@fontsource` lines in `.storybook/preview.tsx`, `.storybook/manager.ts` and
   `playground/src/main.tsx`.

`mono` (code and data) works the same way. Headings, and card and dialog titles, use `sans` too. To give them
their own typeface, add it here as `font-family.serif`, for example, then point `font-family.heading` at it in
`tokens/semantic/typography.json`.

 If your font looks cramped in headings, set `letter-spacing.tight` and
`letter-spacing.snug` to `0em`.

### Shape: `tokens/primitive/dimension.json`

`radius.sm` sets the corners on most components, `radius.md` on buttons, and `radius.lg` on selects, alerts and cards.

`beak` is the one deep top corner on buttons, dialogs and other things that speak. It comes from
Parley's parrot logo, so you'll probably want to switch it off. To do that, set all five `beak` sizes
to the same value as `radius.sm`.

### Icons: `parley.config.json`

Set `iconSet` to `carbon` or `lucide`, then run `npm run tokens`. This changes the icons inside
components. Some example pages use extra Carbon icons, and those won't change. To add another set,
see [Icon's guidance](../src/components/Icon/Icon.guidance.md).

### Check everything still works

```bash
npm test
```

## 3. Change the name and logo

Replace the parrot and the Parley name in the places people will see them:

| File | What to change |
| --- | --- |
| `brand/` | Your logo and `favicon.svg` (keep that file name) |
| `.storybook/manager.ts` | The logo and wordmark at the top of Storybook |
| `src/specimens/Specimens.stories.tsx` | The logo on the example pages |
| `playground/index.html`, `playground/src/App.tsx` | The page title, heading and Storybook link |
| `README.md` | Describe your project |

**Leave `parley` and `pl-` alone in the code**, including `parley.md`, `parley.config.json` and class
names such as `pl-button`. People using your product won't see them, and the checks and AI guidelines
depend on them.

## 4. Connect your own Figma file

Skip this if you aren't using Figma yet, but **don't run `/parley-figma-sync` until it's done**: your copy
still points at Parley's file.

1. Open [Parley's Figma file](https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley) and
   duplicate it to your drafts or team. You need access to it, so ask Parley's owner if it won't open.
2. Copy the new file's key, the long code after `/design/` in its address.
3. In your project, replace every `HK3beo1178bsWkKuC4T1Hy` with your key. It's in each component's
   guidance file, `docs/decisions.md`, this guide and `figma/synced.json`.
4. Run `npm run ai-docs`, then check that a Figma link in Storybook opens the right component.
5. Run `/parley-figma-sync` in Claude Code. It lists what you changed in step 2 and offers to copy it to your
   file.

If you changed the font, you also need it available in Figma. [figma/README.md](../figma/README.md)
has more about how the file works.

## 5. Clear out Parley's history

You can delete these. They record how Parley was made, and your copy works without them.

- `.impeccable/`: saved design reviews.
- `docs/Parley — design system outline.md`: Parley's plan. Also remove the "Full plan" line near the
  top of `CLAUDE.md`.
- `site/`: the search page, if you don't want one. It calls itself "Ask Parley", so change its words if you keep it. If you delete it,
  also remove `site` and the second half of `build:live` from `package.json`, `/search` from `vercel.json`, `site` from `tsconfig.json`
  and `.claude/launch.json`, `site` and `sitePages` from `vitest.config.ts`, and the `tests/site/` folder.
- The entries in `docs/decisions.md`. Keep the file and its template for your own.
- `proposals/kicker/`: a design idea Parley hasn't decided on. Look at it first in case you want
  it. If you delete it, also remove the mentions of `kicker` in `CLAUDE.md` and `docs/proposals.md`.

**Keep the `LICENSE` file.** Parley's MIT licence asks for its notice to stay with the code.

Some documents describe how Parley looks, and AI tools follow what they say. Update these to match
your look:

- `CLAUDE.md`: the "Colour roles" and "beak" rules, under Look.
- `docs/design-foundations.md`: "Parley's character" and "Whose turn is it?".
- `src/components/Button/Button.guidance.md`: it calls the main button ember.

Run `npm run ai-docs` afterwards.

## 6. Put it online

`npm run build:live` makes a folder, `live-site/`, that any web host can serve. It has Storybook at
`/storybook/` and the search page. Parley's is on Vercel, which reads its settings from `vercel.json`.
On another host, make `/storybook` redirect to `/storybook/`, because Storybook doesn't load without the slash.

The main address goes to Storybook until you put something else there. Parley's own website is [a separate project](https://github.com/uxsw/parley-web),
which you don't need.

On Vercel you also get an MCP server at `/mcp`, so AI tools can look things up in your version. Set
`siteUrl` in `parley.config.json` to your own address, so its Storybook links go to the right place,
and change the address in `docs/mcp.md` and `README.md`. [docs/mcp.md](mcp.md) explains how it works.

On GitHub, protect the `main` branch (**Settings → Branches**) and require the **check** job to pass,
so a change that breaks contrast or a component can't be merged.

## Updates

Your copy won't receive later changes to Parley, so you can change anything without worrying about
breaking an update. If Parley adds a component you want, copy its folder and its token file across,
then run `npm run parity`, which lists anything you still need to connect.
