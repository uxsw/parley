# Design foundations: first pass

**Status: first pass, built to change.** Last reviewed 6 December 2026.

Everything here is a first-pass position, written before Pilotlight has a Figma library or page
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

Pilotlight has two goals, in this order:

1. **Learning (primary, now).** A hands-on way to learn how to build a design system well: what
   works, what doesn't, and which tools and techniques help.
2. **A tool (secondary, later).** A starting point for designers on 0→1 work, to get a credible
   prototype out quickly with a familiar design language. Projects may later grow it towards
   their own end users.

While learning is the main goal, we lean towards opinionated choices. If Pilotlight becomes a
shared tool, we revisit how much of that opinion stays in the system and how much moves into the
default theme.

**System vs. default theme.** Pilotlight the system is the tokens, components and behaviour. The
default theme (name to be decided) carries Pilotlight's own voice through colour and rhythm. Other
themes and client re-skins may change that voice, and that's fine, as long as the toolkit
underneath is strong.

## Working principles

Four principles steer decisions. Each has test questions, so that people and AI tools can check
work against them. They are a first draft too.

### 1. Dense by default, calm by design

Pilotlight is for data-led software that people work in all day. We fit a lot of information on
screen, then use rhythm, hierarchy and spacing to keep it readable.

- Does this show the information a working user needs without extra clicks or scrolling?
- Can you still find the most important thing on the screen within a few seconds?
- Is the spacing following the system's rhythm, or has it been made up for this screen?

### 2. Colour with purpose, used generously

Pilotlight uses more colour than most enterprise systems. Colour adds richness and structure, but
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

## Visual language: working decisions

"Leaning" means a direction we're testing; "Open" means not yet decided.

| Area                | Working decision                                                                                                                                                                                                                                                   | Status                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| Density             | Components and interactions are dense by default. Density is set per component with size props. Showpiece and storytelling pages sit outside the system but use its foundations.                                                                                  | Leaning               |
| Colour              | A richer interface, not mostly greyscale. Brand orange used sparingly; petrol for info; stone greys for links. Add a secondary palette of around 7–8 hues, each with a default and a subtle variant, for labels, categories and data viz. Keep status colours separate from categorical colours. | Leaning               |
| Shape               | Small border radius by default. Round shape for avatars, status dots, icon badges and chips. Chips and labels must look different, and chips also get hover and focus states.                                                                                      | Leaning               |
| Surfaces            | Sections can be defined by a 1px border, a background colour, or both.                                                                                                                                                                                             | Open (default to pick) |
| Type: UI scale      | Fixed scale, 14px base, fixed steps above (16, 18, 21…) for components and app screens.                                                                                                                                                                            | Leaning               |
| Type: content scale | Fluid scale, 16px base, larger fluid headings, as a variant for long-form and article pages.                                                                                                                                                                       | Leaning               |
| Typeface            | Atkinson Hyperlegible was a placeholder. Candidates: IBM Plex and Geist.                                                                                                                                                                                           | Open                  |
| Data display        | A foundation: number alignment, tabular figures, empty and loading states, data-viz colour. Details decided when the components are built.                                                                                                                         | Leaning               |
| Motion              | Minimal, functional transitions. Richer motion only if a need arises.                                                                                                                                                                                              | Leaning               |
| Themes              | A named default theme carries the identity. Wireframe and civic themes sit alongside it.                                                                                                                                                                           | Decided               |

## Open decisions

These are deliberately undecided. Each one gets settled when real work forces the question.

| Decision                 | The question                                                                                                                                                                             | Revisit when                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Opinionated vs. neutral  | How much visual opinion lives in the system itself, and how much only in the default theme? Current lean: opinionated, while learning is the main goal.                                  | A choice in a component or template forces it, or Sparck adopts Pilotlight |
| Density vs. calm         | Where is the line between packing information in and keeping screens calm?                                                                                                              | Building the first data-heavy page templates                                 |
| Typeface                 | IBM Plex or Geist? Test both in a dense table and a form.                                                                                                                                | Before building page templates                                               |
| Default theme name       | What is the default theme called?                                                                                                                                                        | Any time                                                                     |
| Surfaces and elevation   | Border or background as the default way to define a section? Working suggestion: borders for structure, tints for grouping, elevation only for things that float (menus, popovers, dialogs). | Building panels, cards and the first templates                               |
| Colour usage             | What job does each secondary hue do?                                                                                                                                                     | Building labels, chips and the first charts                                  |
| Type scale ratio         | Are the UI scale steps hand-tuned or set by a ratio? 14→16→18→21 doesn't follow one ratio.                                                                                               | Setting up type tokens                                                       |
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
