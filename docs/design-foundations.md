# Design foundations: first pass

**Status: first pass, built to change.** Last reviewed 7 December 2026.

Everything here is a first-pass position, written before Parley has a Figma library or page
templates. These are working decisions, not rules.

- **Expect change.** Most of these choices will be revised once we see how the system behaves in
  real layouts.
- **Revisit on purpose.** We go back over this doc at each milestone: Figma library set up, first
  page templates, first real project use.
- **Better evidence wins.** If a decision here gets in the way of a better one, change the
  decision and note what changed and why. Nothing in this doc is a reason to keep a worse choice.
- **Open is fine.** Items marked open are deliberately undecided. We decide them when real work
  forces the question, not before.

## Purpose and audience

Parley has two goals, in this order:

1. **Learning (primary, now).** A hands-on way to learn how to build a design system well: what
   works, what doesn't, and which tools and techniques help.
2. **A tool (secondary, later).** A starting point for designers on 0→1 work, to get a credible
   prototype out quickly with a familiar design language. Projects may later grow it towards
   their own end users.

While learning is the main goal, we lean towards opinionated choices. If Parley becomes a
shared tool, we revisit how much of that opinion stays in the system and how much moves into the
default theme.

**System vs. default theme.** Parley the system is the tokens, components and behaviour. The
default theme (name to be decided) carries Parley's own voice through colour and rhythm. Other
themes and client re-skins may change that voice, and that's fine, as long as the toolkit
underneath is strong.

## Working principles

Four principles steer decisions. Each has test questions, so that people and AI tools can check
work against them. They are a first draft too.

### 1. Dense by default, calm by design

Parley is for data-led software that people work in all day. We fit a lot of information on
screen, then use rhythm, hierarchy and spacing to keep it readable.

- Does this show the information a working user needs without extra clicks or scrolling?
- Can you still find the most important thing on the screen within a few seconds?
- Is the spacing following the system's rhythm, or has it been made up for this screen?

### 2. Colour with purpose, used generously

Parley uses more colour than most enterprise systems. Colour adds richness and structure, but
every hue has a defined job.

- Could you say what job each colour on this screen is doing?
- Could a categorical colour be mistaken for a status (error, warning, success)?
- Does the meaning still come across without colour?

### 3. Foundations travel, flourishes don't

Tokens, type scales and core patterns carry across every theme, project and showpiece page.
Personality lives in the named default theme and in creative pages built outside the system.

- Is this decision a foundation that every theme needs, or a choice for the default theme?
- If a project swaps the colours and typeface, does this still work?
- Is a one-off showpiece pattern being pulled into the core system without good reason?

### 4. Accessible by construction

WCAG 2.2 AA is built into tokens, components and the pipeline, not reviewed at the end.

- Do the colour pairs this uses pass contrast checks in the token pipeline?
- Does it work by keyboard alone, with a visible focus state?
- Does it respect reduced motion, zoom and reflow?

## Accessibility commitment

WCAG 2.2 AA is both the floor and the target. It is well defined and can be tested objectively,
which suits a system that audits itself.

- Text contrast at least 4.5:1, and large text and UI graphics at least 3:1, checked in the token
  pipeline. Subtle colour variants (tinted backgrounds with coloured text or borders) are the most
  likely place to fail.
- Components ship with keyboard support, visible focus and correct semantics. Teams still check
  their own content and flows.
- Motion respects reduced-motion settings.
- Going beyond AA (for example 7:1 body text) is parked, not rejected.

## Character of the default theme

Agreed on 7 December 2026 in a short interview. This is the default theme's character, not a rule
for every theme (principle 3). Use it as the yardstick for specimen pages and critiques: the
question is "does this feel like Parley?", not "is this tasteful?".

**In a sentence:** a well-made instrument. Crafted and warm, crisp and precise. The first thing
people notice is how orderly it is; the warmth is in the details.

- **Closest to:** Linear and Vercel for density, type and restraint; Stripe and Mercury for
  polish and one confident accent.
- **Not:** generic Bootstrap or Material; enterprise grey (heavy chrome, boxes in boxes, washed-out
  greys); trendy startup (gradients, glass, big pills, purple); over-styled (decoration competing
  with the data).

### Visual direction

- **Colour: neutral chrome, rich data.** The interface chrome stays warm-neutral and quiet. Colour
  is generous where it carries meaning: data, tags, categories and status. Actions, selected
  controls and focus are ink. Ember is kept for one signature mark per screen (the selected tab's
  underline, the current item in a contents list, a short rule above a page's kicker) and the
  brand surface, which sits on ember 600 with white text. This is how principle 2 applies to the default theme.
- **Neutrals:** warm stone and paper greys, slightly off-white backgrounds. Never cool blue-grey.
- **Shape:** tight, 2–4px. Fully round only for avatars, status dots, badges and chips.
- **Structure, by role:** hairline borders for structure (tables, panels, dividers), warm tints
  for grouping (sidebars, callouts), shadow only for things that float (menus, popovers, dialogs).
- **Sections: a hairline and a label, not a box.** A section of a page is ruled above with a
  hairline, with a small mono label or a heading under it. Boxes are only for things that are
  objects in their own right: cards, dialogs, alerts, fields. So boxes never sit inside boxes.
  From the Guardian: rules between things, and small labels above them.
- **Controls: light and crisp.** Hairline borders; a solid fill only for the primary button.
- **Type:** semibold headings with slightly tighter letter-spacing at large sizes. One big title
  set close (1.1), then a sharp drop to section headings near body size. Tabular figures, and
  IBM Plex Mono for data, IDs, codes and small labels above titles.
- **Errors:** small, regular weight, under the field, with an icon. No bold red text above the
  control, no thick borders or bars: those read as a government service.
- **Detail:** craft shows in small things: focus rings, hover states, 1px insets, tuned
  transitions. A few signature touches from the ember spark (a selected-state mark, a success
  moment), used sparingly.
- **Motion: functional and tuned, with a little delight.** Short, consistent transitions on hover,
  focus, open and close, plus a few signature moments. Always respects reduced motion.

### Voice

Plain, with warmth. Short sentences, active voice, and say exactly what happens. Human where it
helps ("We'll save your answers as you go"), never jokey.

### Test questions

- Is order and precision the first thing you notice?
- Is each colour on the screen doing a job, or is it decorating the chrome?
- Could this be mistaken for Bootstrap, Material or a generic SaaS template?
- Does the warmth come from details (neutrals, type, small touches) rather than decoration?
- Is any box sitting inside another box? If so, should the outer one be a hairline and a label?
- Could this be mistaken for a government service (GOV.UK Design System)?

### First moves to try

Starting points to test on the specimen pages, not decisions. Each one is judged against the
test questions above, in every theme.

1. Warm the neutrals and check the background and surface steps. *Revised 8 Dec 2026: the first
   pass read beige. The light stone steps now lean yellow with less chroma; the page is a
   near-white (stone 25) and cards a step darker "dirty white" (stone 50), with white fields.
   Ember 600 is the lightest that keeps white text at 4.5:1 (`#cf4824`).*
2. Tighten the default radius to 2–4px.
3. Semibold headings with tighter letter-spacing (needs letter-spacing tokens). *Done 7 Dec 2026:
   `font-weight.heading` and `letter-spacing.*` tokens.*
4. Lighten controls: hairline borders on secondary buttons and fields. *Done 8 Dec 2026: 1px
   checkbox and radio borders, and fields, checkboxes and radios darken their border on hover
   (`color.border.hover`). Inline code sits on a subtle tint.*
5. Apply the border and tint roles across the specimens. *Started 7 Dec 2026: alerts are a tint with no
   border or stripe; dialogs float with the `shadow.float` token, 4px corners and a lighter
   backdrop.*
6. Add motion tokens (durations and easing). *Done 8 Dec 2026: colour fades on controls, a
   tick, thumb and dot that move, and a dialog that fades and rises. No signature moment yet.*
7. Try one ember signature detail. *Done 7 Dec 2026: ink actions and controls, ember only on the
   selected tab (the `color.signature` role). 8 Dec: the brand surface moved to the lighter 600,
   with all its text white (no tint passes there), and every specimen page has exactly one
   ember mark.*

## Visual language: working decisions

"Leaning" means a direction we're testing; "Open" means not yet decided.

| Area                | Working decision                                                                                                                                                                                                                                                   | Status                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| Density             | Dense by default: 14px text and 32px controls (24px small, 40px large). Density is then set per component with size props. Showpiece and storytelling pages sit outside the system but use its foundations. | Decided (Dec 2026)    |
| Colour              | Neutral chrome, rich data: warm-neutral chrome, generous colour for data, tags, categories and status. Ink for actions, selected controls, focus and the emphasised value in a chart (`color.data.*`); ember only for the signature mark and the brand surface; petrol for info; stone greys for links. Add a secondary palette of around 7–8 hues, each with a default and a subtle variant, for labels, categories and data viz. Keep status colours separate from categorical colours. | Leaning |
| Shape               | Tight radius, 2–4px, by default. Round shape for avatars, status dots, icon badges and chips. Chips and labels must look different, and chips also get hover and focus states. | Leaning (Dec 2026) |
| Surfaces            | By role: hairline borders for structure, warm tints for grouping, shadow only for things that float. Sections are a hairline and a label, never a box; boxes only for objects (cards, dialogs, alerts, fields). | Leaning (Dec 2026) |
| Type: UI scale      | The standard scale. Fixed, 14px base, hand-tuned steps: 12, 13, 14, 16, 18, 21, 24, 28, 32px. Used by components and app screens. | Decided (Dec 2026)    |
| Type: content scale | Fluid, 16px base, larger fluid headings, opted into with `data-type-scale="content"` for long-form and article pages. | Decided (Dec 2026)    |
| Typeface            | IBM Plex Sans, with IBM Plex Mono for code and data. Chosen from experience on previous projects rather than a side-by-side test. Atkinson Hyperlegible was a placeholder. A comparison with Geist is parked, not rejected. | Decided (Dec 2026)    |
| Brand mark          | Parrot: a macaw's head split down a vertical seam, hood and cut-out face with a ringed eye on the left, beak with the mouth cut out on the right. Drawn by John in Figma. A small cut with a heavier hood serves 16–24px. Ember is only ever the beak. Replaced Ignition (ring and spark) after the rename. Files, construction and what may vary in `brand/README.md`. | Decided (Dec 2026)    |
| Data display        | A foundation: number alignment, tabular figures, empty and loading states, data-viz colour. Details decided when the components are built.                                                                                                                         | Leaning               |
| Motion              | Short, tuned transitions on hover, focus, open and close, plus a few signature moments. `duration.fast` (120ms) for colour, `base` (180ms) for small movements; `easing.standard` and `easing.enter`. Reduced motion keeps colour fades and drops movement. | Leaning (Dec 2026) |
| Themes              | One theme carries the identity. Wireframe and civic themes were removed (Dec 2026); projects restyle the base tokens instead.                                                                                                                                                                   | Decided               |

## Open decisions

These are deliberately undecided. Each one gets settled when real work forces the question.

| Decision                 | The question                                                                                                                                                                             | Revisit when                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Opinionated vs. neutral  | How much visual opinion lives in the system itself, and how much only in the default theme? Current lean: opinionated, while learning is the main goal.                                  | A choice in a component or template forces it, or Sparck adopts Parley |
| Density vs. calm         | Where is the line between packing information in and keeping screens calm?                                                                                                              | Building the first data-heavy page templates                                 |
| Default theme name       | What is the default theme called?                                                                                                                                                        | Any time                                                                     |
| Colour usage             | What job does each secondary hue do?                                                                                                                                                     | Building labels, chips and the first charts                                  |
| Shape as a signal        | Should shape carry meaning across the system? Not a principle for now.                                                                                                                   | A pattern appears in page templates                                          |
| Beyond AA                | Any accessibility commitments past WCAG 2.2 AA?                                                                                                                                          | After the core components are built                                          |

## References

- [Ant Design: design values](https://ant.design/docs/spec/values/). Four values; "Certain"
  (predictable, consistent) is the closest fit.
- [Atlassian Design System: accessibility](https://atlassian.design/foundations/accessibility).
  Concrete accessibility principles with contrast figures.
- [IBM Design Language: principles](https://www.ibm.com/design/language/philosophy/principles).
  Principles written as test questions, the format used above.
- Vercel's Geist design system. Colour scales with default and subtle variants, a model for the
  secondary palette.
