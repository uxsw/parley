# Setting up a Figma file

A project's Figma file gets Parley's variables from one generated file. Claude creates them
in the file through its Figma connection, or you import the file with the free version of
Tokens Studio. No paid Figma or Tokens Studio plan is needed.

**One brand per Figma file.** A project with its own brand has its own copy of the code and its own file.

## 1. Generate the token file

`tokens.json` in this folder is always up to date (the pre-commit hook rebuilds it). The file has three
token sets, which become three Figma variable collections:

| Set            | What's in it                                                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Primitives** | Palettes and scales: `color/brand/600`, `space/4`, `touch-size/md`, `font-size-ui/md`                                   |
| **Semantic**   | Colour roles on the default surface, status colours, spacing, font sizes and headings: `color/text/default`, `space/md` |
| **Components** | Every value each component uses: `button/bg/primary`                                                                    |

Each variable points at the one it comes from, as in the code: `button/bg/primary` →
`color/action/primary/background` → `color/brand/600`. Change a primitive and everything that
uses it follows.

## 2. Get the variables into Figma

### Ask Claude (recommended)

In Claude Code, run `/parley-figma-sync` and give it the Figma file's URL. It creates the three collections, each with one mode called Value,
with the same names and links, and it updates variables that already exist rather than adding
copies. This is how the Parley file was set up (December 2026).

Each variable is limited to the Figma fields it belongs in, so the pickers stay short: colours
named `…/bg` only appear for fills, `…/fg` for text, `…/border` for strokes; spacing only for
gaps and padding; and so on. Primitive colours, primitive spacing and the `font-size-ui` and
`font-size-content` scales appear in no picker, so designers bind to semantic and
component variables, as the code does. Line heights appear in no picker either (see below).

Each variable also has its code name (Figma's code syntax), so Dev Mode and AI tools reading the
file name tokens as the code does: `var(--pl-color-background-default)` for primitive
and semantic variables, and the Sass name for component variables
(`tokens.$button-bg-primary`), which have no CSS custom property.

Tokens Studio's export sets no code syntax. After importing that way, ask Claude to set it.

### Or import it with Tokens Studio

Button names below are the plugin's own (checked against its source, December 2026). The
import with this file format hasn't been tried end to end yet: if the collections come out
empty, use the route above.

1. Open **Tokens Studio for Figma** in the file. If it asks where to keep tokens, choose
   **Local document** (Settings → Token Storage, if it doesn't ask).
2. Check the format badge in the footer reads **Legacy**; if it says W3C, click it to switch.
   The file is in Tokens Studio's own format (`value`, `type`), which the plugin calls Legacy. It
   is the one format its import always reads: given the W3C format (`$value`), it can import the
   sets with no tokens in them.
3. Click the **zip-file icon** in the footer (tooltip "Load and export") → **Load from
   file/folder** → **Choose file**, and pick `tokens.json`.
4. The **Sets** list should show Primitives, Semantic and Components. Tick all three
   (Active), so none is "source" only.
5. **Styles & Variables → Export styles & variables to Figma**. Open the **Token Sets** tab (the
   Themes tab is the paid route), check all three are under "Sets selected for export", then
   **Export**.
6. Check the Variables panel: three collections, each with one mode, and component variables
   showing as aliases (a link icon), not plain values.

Sizes are already in pixels, so the plugin's base font size setting doesn't matter.

## 3. Build with the variables

- Bind components to **component** variables (`button/…`) where the component has them, and
  semantic variables otherwise. Never bind a component to a primitive.
- Bind type to `font-size/*`, not `font-size-ui/*` or `font-size-content/*`.
- Text styles set line height as a percentage (150% for `line-height/normal`). Figma treats a
  number variable on line height as pixels, so don't bind `line-height/*` directly.

## Components

Each component has its own page, named as in its guidance, with the component in a section and
examples below it. Recipes have pages of their own, such as `Recipe: Header`. Each component's guidance links to its Figma
component (the `figma` field). Stack, Grid and Container have no Figma component: use auto layout. Some pages also
hold parts that only exist in Figma, to build the component from: `Accordion item` and `_Accordion content` (Accordion; the second is what a row opens to show, to write in or swap), `Radio` (Radio group), `AiLabel panel` (AI label), `Tab`
(Tabs), `Alert dismiss` (Alert), `Select option`, `Select group label` and `Select menu` (Select),
`Combobox menu` (Combobox), `Menu item` (Menu), `Main nav menu` (Main nav), `Showcase item` (Showcase), `_Frame content` (what a Frame starts with, to swap for something real), `Text input action` (Text input), and `_Field control` (Field's placeholder
control, to swap for a real one). Table's page has `Table header` and `Table cell` too, which code also has, and Stat's has `StatGroup`. For a table with
more or fewer rows or columns, detach `Table`: its cells stay linked.

Figma component properties use the React prop names (`variant`, `size`, `shape`, `iconStart`), plus:

- `state` (default, hover, focus, disabled), which in code comes from the browser. Select and
  Combobox also have `open`, while their list is showing. Button doesn't: use `hover` while its Menu is open. Text input also has `readOnly`.
  Link has `current`, which in code comes from `aria-current`. Button has `loading`, which in code is a prop.
- `open` on Accordion item: whether the row is open, which in code the browser keeps (`defaultOpen` starts it open).
  `description` and `meta` show or hide `description text` and `meta text`.
- `layout` on Main nav, Header and Footer: how they're arranged, which in code follows the space they have. Main nav
  also has `open`, while its menu is showing. `actions` on Header shows or hides them, and in code is content.
- `scrolls` on Table: whether it's too wide for its space, which in code it works out itself. `state=hover` on Table header
  and Table cell is one cell of a tinted row, so set it on every cell in the row. Their `content` chooses between text and a
  Link or Button, and in code is whatever's inside.
- `linked` on Card, Showcase item and Stat: whether there's an `href`.
- `picture` on Stat and StatGroup: whether there is one. `picture content` swaps it: the pictures on Stat's page (`_Stat picture`) are
  examples, so add your own. `layout` is a row or a list, which in code follows the space.
- `divider` on Stat: the line before a figure with a picture, down the gap in a row and above it in a list. Turn it off on the first.
- `stat 3` to `stat 6` on StatGroup show or hide its figures, which in code are its children.
- `explanation` on AiLabel: whether it has content, which in code is what makes it a button. It also has `open`, while its
  panel is showing.
- `status` on AiAnswer is the React prop. `answer` and `answer so far` are its content, finished and unfinished.
- `state=hover` on PromptField is a pointer over its send button. The field itself has no hover.
- `filled` on Text input, Textarea, Prompt field, Select and Combobox: whether it has a value, which switches between
  the placeholder and value text.
- `error` on Checkbox shows its message (`error text`), on the `invalid=true` variants only.
  On Switch it works on every variant, because a Switch is never marked invalid.
- Where a prop takes content, a text property (`label` for a Button's children) or an icon swap
  (`iconStart icon`). `Tab` has `count` to show the number and `count value` for the number itself.
- A separate set where the code changes shape on its own: `Button (icon only)` is a Button with
  an icon and no label.

Icons live on the Icons page, drawn in IBM Carbon, Parley's default icon set:

- **Role icons** (`Icon/close`, `Icon/status-warning`): one component per role in
  `icons/contract.json`, the icons Parley's own components use. In code, `<Icon name="…" />`.
- **Other Carbon icons** (`Carbon/Add`): icons used in examples that aren't roles. In code they
  come from `@carbon/icons-react`.

Button's icon swaps suggest all of them. For any other icon while designing, insert it from
Carbon's own icon library (carbondesignsystem.com, Figma Community), fill it with
`color/text/default` and size it with an `icon/size/*` variable. If a new component needs it,
it becomes a role when the component is built. A project using another set can redraw these
components; nothing else depends on how they look.

A component's description is what AI tools reading Figma take as instructions. It has three
parts:

1. The guidance `summary`.
2. **Behaviour:** what the visuals can't show (keyboard, focus, states, assistive technology),
   from the guidance's Accessibility section.
3. **Figma only:** anything drawn for Figma that code must not copy. For example, the focus
   ring layer draws the global `:focus-visible` outline, and its corner radius isn't a token.

The same text is also in annotations (a paid Figma plan, since December 2026), so it shows in
Dev Mode and satisfies Figma lint:

- On each component set: **Behaviour** (Interaction category) and **Figma only** (Development),
  copied from the description. Change the description first and copy it across.
- On each variant whose state needs explaining: what that state does, for example focus,
  hover, disabled, error, checked or selected (Interaction, Accessibility or Content).

Figma lint's hard-coded value warnings on the focus ring corners (6px on most controls) are
expected, for the same reason as the third part.

Table's cells have typed-in padding: above and below the text (11.5px, or 12px in a column heading) and around a
quiet button (8px above and below, 3px before it). In code these are worked out from `table/row-height`,
`table/control-height`, `table/control-padding-inline` and `table/cell-padding-inline`, and Figma can't bind a sum.

Corners: set a speaking component's top-right corner to its `beak` variable and the other three to
its `radius` variable (use independent corners). Button's bottom-right corner is `button/radius/tip`,
except when disabled. Fields only have the beak in their focus variant. Checkbox never has it: all four
corners are `checkbox/radius`.

## What a Figma file doesn't have

Figma's free plan allows one mode per collection, so a Figma file has:

- **The default surface only.** Subtle, inverse and brand sections are designed and checked in
  code and Storybook. On a paid Figma plan, `npm run figma:tokens -- --surfaces` writes
  the surfaces as a Tokens Studio theme group, so a paid Tokens Studio plan can export them as
  modes. That route isn't tested yet.
- **The UI type scale.** `font-size/*` points at the UI scale. For a long-form page, apply the
  content sizes directly (`font-size-content/*`). Fluid headings are a code feature: Figma gets
  both ends, `font-size-content/xl` (large screens) and `font-size-content-min/xl` (small).
- **No `rem`.** Sizes are in pixels at a 16px base.

## Keeping Figma and code in step

The code is the source of truth, but changes can start on either side. In Claude Code, run:

```
/parley-figma-sync
```

It compares the two, shows you what changed and where, asks what to copy, and then copies it. It
needs Claude's Figma connection, with edit access to the file.

**You changed variables in Figma.** Change them in the Variables panel as normal, then run
`/parley-figma-sync`. The new values go into the right files in `/tokens`, the contrast and layer checks
run, and you review the result as a pull request. Anyone with edit access to the file can make the
change; only the person running the sync needs Claude Code.

**The code changed.** A commit or pull request that changes tokens ends with a reminder, "Figma is
behind", and the list. Run `/parley-figma-sync` once the change is agreed. The reminder never blocks
anything.

**Both changed the same variable.** It asks you which to keep.

Some changes in Figma need a conversation first, so they are listed and not copied:

- **New, renamed or deleted variables.** Names are shared with the CSS and Sass.
- **A plain value where there was a link**, such as a hex colour typed into `card/bg`. Outside
  Primitives, every variable points at another one.
- **Font families.** The code also needs the fallback fonts and the font files.

What it doesn't cover: component drawings (only their variables), motion, shadows and letter
spacing (Figma variables can't hold them), and the subtle, inverse and brand surfaces. Nothing
watches Figma, so a change made there is only noticed when someone runs the sync.

`synced.json` in this folder records the values both sides had at the last sync. That is
how it tells which side changed. Commit it with the token changes; never edit it by hand. The work
is done by `scripts/figma-sync.js`, which explains its own commands.
