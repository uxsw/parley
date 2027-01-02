# Design foundations: first pass

**Status: first pass, built to change.** Last reviewed 12 December 2026.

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
shared tool, we revisit how much of that opinion stays in the system and how much moves into
Parley's look.

**System vs. look.** Parley the system is the tokens, components and behaviour. Parley's look is its
own voice, through colour and rhythm. A project that takes a copy may change that voice, and that's
fine, as long as the toolkit underneath is strong.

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

### 3. Foundations travel, expression is tuned with tokens

Token names, type scales and core patterns carry across to every copy of Parley. Components can have
character of their own, as long as what makes them expressive is held in tokens, so another project can
turn it down or off. The beak works this way: a project that wants plain corners sets it to 2px. New
expression is tried on creative pages first, and enters the system through a [proposal](proposals.md).

- Is this decision a foundation that every project needs, or part of Parley's own look?
- If a project swaps the colours and typeface, does this still work?
- Can a project turn this expression down using tokens alone, and does the component still work?
- Has this idea earned its place in the system, or is it better as a one-off?

*Replaced "Foundations travel, flourishes don't" on 24 Dec 2026. It kept personality out of the
components, but the aim is now expressive pages built entirely from the system.*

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

## Parley's character

Agreed on 7 December 2026 in a short interview. This is Parley's own look, not a rule
for every project that takes a copy (principle 3). Use it as the yardstick for specimen pages and critiques: the
question is "does this feel like Parley?", not "is this tasteful?".

**In a sentence:** a well-made instrument. Crafted and warm, crisp and precise. The first thing
people notice is how orderly it is; the warmth is in the details.

- **Closest to:** Linear and Vercel for density, type and restraint; Stripe and Mercury for
  polish and one confident accent.
- **Not:** generic Bootstrap or Material; enterprise grey (heavy chrome, boxes in boxes, washed-out
  greys); trendy startup (gradients, glass, big pills, purple), except the one gradient that means AI (see
  "Talking to AI"); over-styled (decoration competing
  with the data).

### Visual direction

- **Colour: ember acts, petrol is chosen.** Two colours carry the identity, taken from the parrot,
  and each has one job. *Ember* (the beak) is the primary action, the signature mark and the brand
  surface. *Petrol* (the plumage) is what is chosen, and the quiet actions: checked controls, the
  selected tab, the current page, focus, tertiary buttons, and the value that matters in a chart.
  Links aren't petrol: they are near-black and underlined (except in a row of navigation, where the
  current one gets a petrol line), because coloured links made pages look
  like a government service. *Links changed on 20 Dec 2026.* Selected is never ember: beside red errors, an ember "on" state
  reads as a problem. The chrome around them stays warm-neutral, and status, tags and data are
  generous with colour. This is how principle 2 applies to Parley's look. *Replaced "ink
  actions, ember once per screen" on 12 Dec 2026: it was orderly but too plain to have an identity.*
- **The seam.** The mark is a head split by a vertical line into two parts. Components with two
  parts split the same way, and the smaller part takes the colour. That part is full height and holds
  something; a thin coloured stripe down one side is not a seam. *Nothing uses it since 20 Dec 2026,
  when alerts lost their icon block and linked cards their arrow panel. Open: keep it for a component
  that needs it, or leave it to the mark.*
- **The beak: whose turn it is to speak.** A parley is a conversation, and one deep curve at the
  top-end corner marks who has the floor. See "Whose turn is it?" below. *Added 12 Dec 2026.*
- **Neutrals:** warm stone and paper greys, slightly off-white backgrounds. Never cool blue-grey.
- **Shape:** sharp, 2px corners, plus the beak where something speaks. Buttons and tabs are softer, at 4px, with a square tip below the beak; whether other components follow is decided as we get to them. Checkboxes are 4px too, with no beak. Selects and their lists have 8px corners and no beak. So do alerts and cards. Text inputs have 8px corners too, and open the beak while focused. Fully round only for avatars, status dots, badges, chips, and the things that act as eyes (radio, switch, a select's arrow).
- **Structure, by role:** hairline borders for structure (tables, panels, dividers), warm tints
  for grouping (sidebars, callouts), shadow only for things that float (menus, popovers, dialogs).
- **Sections: a hairline and a label, not a box.** A section of a page is ruled above with a
  hairline, with a small mono label or a heading under it. Boxes are only for things that are
  objects in their own right: cards, dialogs, alerts, fields. So boxes never sit inside boxes.
  From the Guardian: rules between things, and small labels above them.
- **Controls: light and crisp.** Hairline borders; solid fills only for the primary and danger
  buttons and checked controls.
- **Type:** a single sans-serif, Geist, in two weights: semibold for headings and titles, regular for
  everything else, including buttons, labels and tabs. Hierarchy comes from size, space and colour
  before weight. Slightly tighter letter-spacing on large headings. One big title
  set close (1.1), then a sharp drop to section headings near body size. Tabular figures, and
  Geist Mono for data, IDs, codes and small labels above titles. The Parley wordmark is the only
  thing in a script face: it's a drawing (`brand/parley-wordmark.svg`), kept small, not a font to use.
  *Replaced Bricolage Grotesque headings over IBM Plex Sans on 20 Dec 2026.*
- **Errors:** small, regular weight, under the field, with an icon. No bold red text above the
  control, no thick borders or bars: those read as a government service.
- **Detail:** craft shows in small things: focus rings, hover states, 1px insets, tuned
  transitions. A few signature touches from the ember spark (a selected-state mark, a success
  moment), used sparingly.
- **Motion: functional and tuned, with a little delight.** Short, consistent transitions on hover,
  focus, open and close, plus a few signature moments. Always respects reduced motion.

### Whose turn is it?

The mark has three parts: a straight seam, one deep curve (the beak) and a round eye. Every Parley
component is drawn from those three, and each part says something about the conversation between
the product and the person using it. Agreed as a first pass on 12 December 2026.

| Part     | Means                  | Where                                                                                     |
| -------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| **Beak** | This one is speaking   | Always on buttons, dialogs and the selected tab. On fields you type in, only while they have focus: it's your turn. Not if they're read-only. Not on Select or Combobox, which have an eye instead, on alerts, whose colour and icon say enough, or on cards, which come in sets. Not on a checkbox, which is too small for it. |
| **Square** | Listening, or silent | Fields at rest, and checkboxes; anything disabled, and a button that is loading.                                         |
| **Eye**  | Open when chosen       | A radio's pupil opens. A switch's pupil looks the way it is set. A live alert's icon blinks once. The arrow on a Select or Combobox sits in an eye, which blinks and turns petrol as the list opens. See the blink, below. |
| **Seam** | Two parts, one thing   | Nothing at the moment. It was an alert's icon block and a linked card's arrow panel.       |

Rules that keep it a language rather than a decoration:

- **One beak per object, always at the top-end corner** (top right in English; it flips in
  right-to-left languages). Never two deep curves, and never a different corner.
- **The beak grows with the object:** `beak.xs` (8px) for the smallest things up to `beak.xl` (32px) for a
  dialog. The other three corners stay at 2px, except on buttons, tabs and checkboxes (below), and on dialogs, text inputs and textareas, where they are 8px.
- **The tip: buttons and the selected tab.** The corner below a button's beak is square, so the curve
  comes down to a point, like the beak in the mark. The other two corners are 4px. When the button
  is pressed the beak and the tip both settle to 4px, and a disabled button stays that way. A tab sits on a line, so both its bottom corners are
  square, and it doesn't change when pressed. *Added 20 Dec 2026.*
- **A checkbox has no beak.** At 18px it was too small to read clearly, and awkward beside the tick. It has
  four 4px corners, and the tick says it's chosen. *Changed 22 Dec 2026.*
- **Never the only signal.** State always shows in another way too: a fill, a tick, a ring, a
  label. Someone who never notices the beak loses nothing.
- **A field you choose from has an eye, not a beak.** Select and Combobox are filled, with no outline and
  four 8px corners that never change, so they don't look like a text input or a button. *Added 20 Dec 2026.*
- **A field you type in has an outline, and a beak while you type.** A TextInput matches Select in height,
  corners and text size, so a form lines up. A Textarea is the same field with room for more lines. The outline and white fill say "type here"; Select's tint
  and eye say "choose". A read-only field is flat with a hairline. *Added 20 Dec 2026.*
- **An alert has no beak.** It has four 8px corners, like Select, so the only beak in it is its action's button: that is
  the thing to press. *Added 20 Dec 2026.*
- **A card has no beak.** Cards come in sets, and a deep curve on every one is the first thing you see
  in a grid. They have four 8px corners, and the beaks are left to the buttons inside. *Added 20 Dec 2026.*
- **A menu has no beak.** It's a list like Select's, with four 8px corners, and the button that opens it has the
  beak. *Added 23 Dec 2026.*
- **An accordion has no beak.** Its rows come in sets, like cards, with hairlines between them and no box. Its arrow is
  plain, not an eye: it turns, and never blinks. *Added 30 Dec 2026.*
- **A table has no beak.** Hairlines and no box, like an accordion. The beaks are left to the buttons in its rows.
  *Added 30 Dec 2026.*
- **A stat has no beak.** Key figures come in sets, like cards. A picture in one has four 8px corners. *Added 2 Jan 2027.*
- **A dialog keeps its beak.** It interrupts to ask something, so it is speaking. Its other three corners are
  8px, like the fields and cards around it. A large dialog fills a phone's screen, so it has no corners
  there. *Added 23 Dec 2026.*
- **Motion explains the turn changing.** The beak opens, closes, or the thing opens out from its
  seam. Nothing loops, bounces, or moves before it is asked to. The exceptions
  are things in progress: the spinner in a loading button, a skeleton, and the edge of a prompt field while AI is
  working. *Added 23 Dec 2026. Skeleton and prompt field added 28 Dec.*
- **The blink is for eyes only.** Only a round thing or a status icon blinks, and only for two
  reasons: you changed it (switch, radio, a select's list opening or closing), or it has just arrived to tell you something (a live
  alert, once, after it opens). Never on hover, never on keyboard focus, never repeating. The one
  exception is the mark itself, where it is shown large.
- **One long moment.** `duration.speak` (420ms) is only for something arriving to tell you
  something, which today means a live alert. A field's
  corner opens over `duration.unfold` (320ms), because it is a shape changing, not a response you
  wait for: the focus ring is there at once. A select's eye blinks over `duration.blink` (480ms), so the
  blink can be seen, but the list is open at once. Everything else stays within 240ms.
- **A blink is a lid, not a squeeze.** The lid comes down over an eye that stays still. An eye that
  narrows evenly looks like a coin turning over.
- **With reduced motion** the shapes and colours still change, and nothing travels.
- **A project can turn it down.** Every beak comes from the `beak.*` tokens, so a project that
  wants plain corners sets them to 2px (principle 3).

#### Where this goes next

Directions for components that don't exist yet, not designs. Test each against the table.

- **Toast:** an alert that arrives, so it opens from its icon in the same way.
- **Tooltip and popover:** they speak, so they have the beak, but quickly and without the long moment.
- **Loading a page or a section:** Skeleton, when the shape of what's coming is known. When it isn't, the
  eye, half closed, rather than another spinner. It needs a still version. Buttons use a spinner, because it is understood at a glance at 16px.
- **Empty states:** nothing has been said yet. Square, quiet, with one button to start.
- **Avatars and presence:** round, because they are people: an open eye for present, shut for away.
- **Comments and chat:** the beak points towards whoever is speaking. This is the one place it
  may need a second corner.
- **Charts:** the bar that matters is petrol; bars have one curved corner.
- **Success after a long task:** the mark itself may blink. Once, and only there.

### Talking to AI

People should always know when they're asking AI something, and when they're reading something it wrote. So AI
has a look of its own, and nothing else may borrow it. *Agreed 28 Dec 2026, from the
[AI look proposal](../proposals/ai-look/proposal.md). All four components are built: Skeleton, AiLabel, PromptField and AiAnswer.*

- **One gradient, and it means AI.** Ember, damson and petrol, only on the edge of a prompt field (2px) and of an
  answer from AI (1px). Never on a button, never as a fill, never as decoration.
- **Always with words.** The letters "AI" go with it, and plain text says that AI can be wrong. There is no
  sparkle icon.
- **Damson means AI.** So it isn't free for tags, categories or charts.
- **An outline means you can press it.** AiLabel has one when it opens an explanation, and none when it's only a mark.
- **A shape of its own.** A prompt field has fully round ends and never a beak, because this is a different kind of
  conversation. Nor does an answer.
- **Its own focus.** A soft ring touches the gradient, which gets thicker. The usual outline made a second line
  around it.
- **It moves while AI is working.** The field's edge sweeps once on focus, then keeps moving only while an answer
  is on its way. The answer's edge never moves. With reduced motion, neither does.
- **It says "AI", never a model's name.** A product can name its own feature, as Parley does with Polly.
- **Judge a gradient by what people see, not how it's made.** The light passing over a Skeleton is drawn with one, but
  people see light, so it's fine. It stays neutral, and never takes these colours.
- **What isn't AI stays plain**, even beside something that is.

### Pictures

Small pictures that support words have a style of their own: flat blocks, circles and one deep curve, in one of five colour sets. Where
there's a number, the picture counts it. The rules and examples are in [Illustration](illustration.md). *Added 2 Jan 2027.*

### Button order

In a dialog, buttons sit at the end of the row, with the way out first and the main action last, in the
corner: Cancel, then Save. A destructive action goes in the same place as a constructive one: Keep draft, then
Delete draft. So the button in the corner always goes ahead, and the one before it always backs out. Colour says
which kind it is: ember to go ahead, red to destroy. *Added 23 Dec 2026, for dialogs. Forms on a page still
start with the main action; see the roadmap.*

### Voice

Plain, with warmth. Short sentences, active voice, and say exactly what happens. Human where it
helps ("We'll save your answers as you go"), never jokey.

Parley's own website is different: it's John's case study, so it says "I", uses trade words and has opinions. Its rules are
provisional, and in the [spec for its pages](https://github.com/uxsw/parley-web/blob/main/docs/site-pages.md#rules-for-the-words). *Added 1 Jan 2027.*

### Test questions

- Is order and precision the first thing you notice?
- Can you tell what is speaking and what is waiting for you, with the colour removed?
- Is each colour on the screen doing a job, or is it decorating the chrome?
- Could this be mistaken for Bootstrap, Material or a generic SaaS template?
- Does the warmth come from details (neutrals, type, small touches) rather than decoration?
- Is any box sitting inside another box? If so, should the outer one be a hairline and a label?
- Could this be mistaken for a government service (GOV.UK Design System)?

### First moves to try

Starting points to test on the specimen pages, not decisions. Each one is judged against the
test questions above.

1. Warm the neutrals and check the background and surface steps. *Revised 8 Dec 2026: the first
   pass read beige. The light stone steps now lean yellow with less chroma; the page is a
   near-white (stone 25) and cards a step darker "dirty white" (stone 50), with white fields.
   12 Dec: cards are white too; the grey made them look dull.
   Ember 600 is the lightest that keeps white text at 4.5:1 (`#cf4824`).*
2. Tighten the default radius to 2–4px. *Done 12 Dec 2026: 2px on every component. 20 Dec: 4px on buttons.*
3. Semibold headings with tighter letter-spacing (needs letter-spacing tokens). *Done 7 Dec 2026:
   `font-weight.heading` and `letter-spacing.*` tokens.*
4. Lighten controls: hairline borders on secondary buttons and fields. *Done 8 Dec 2026: 1px
   checkbox and radio borders, and fields, checkboxes and radios darken their border on hover
   (`color.border.hover`). Inline code sits on a subtle tint.*
5. Apply the border and tint roles across the specimens. *Started 7 Dec 2026: alerts are a tint with no
   border or stripe (*12 Dec: too faint; a solid icon block and a stronger tint. 20 Dec: the stronger tint alone, with a dark icon*); dialogs float with the `shadow.float` token and a lighter
   backdrop.*
6. Add motion tokens (durations and easing). *Done 8 Dec 2026: colour fades on controls, a
   tick, thumb and dot that move, and a dialog that fades and rises. 12 Dec: signature moments added, see
   "Whose turn is it?".*
7. Try one ember signature detail. *Done 7 Dec 2026: ink actions and controls, ember only on the
   selected tab (the `color.signature` role). 8 Dec: the brand surface moved to the lighter 600,
   with all its text white (no tint passes there), and every specimen page has exactly one
   ember mark. 12 Dec: replaced by "ember acts, petrol is chosen".*

## Visual language: working decisions

"Leaning" means a direction we're testing; "Open" means not yet decided.

| Area                | Working decision                                                                                                                                                                                                                                                   | Status                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| Density             | Dense by default: 14px text and 36px controls (28px small, 44px large). Select, Combobox and TextInput are 44px by default, and a Textarea is as tall as its answer (20 Dec 2026). Controls were 32px until 12 Dec 2026, which looked slim around 14px text. Density is then set per component with size props. Showpiece and storytelling pages sit outside the system but use its foundations. | Decided (Dec 2026)    |
| Colour              | Ember acts, petrol is chosen: ember for the primary button, the signature mark and the brand surface; petrol for checked controls, the selected tab, focus, quiet buttons, info and the emphasised value in a chart (`color.data.*`). Links are near-black and underlined. Warm-neutral chrome, generous colour for data, tags, categories and status. Add a secondary palette of around 7–8 hues, each with a default and a subtle variant, for labels, categories and data viz. Keep status colours separate from categorical colours. | Leaning (Dec 2026) |
| Shape               | Sharp 2px corners, plus the beak (one deep top-end curve) on whatever is speaking: see "Whose turn is it?". Buttons and the selected tab have 4px corners and a square tip below the beak (20 Dec 2026); Checkbox has 4px corners and no beak (22 Dec 2026); Select, Combobox, Alert and Card have 8px corners and no beak; TextInput and Textarea have 8px corners and the beak while focused; other components are decided one at a time. Round shape for radios, switches, avatars, status dots, icon badges and chips. Chips and labels must look different, and chips also get hover and focus states. | Leaning (Dec 2026) |
| Surfaces            | By role: hairline borders for structure, warm tints for grouping, shadow only for things that float. Sections are a hairline and a label, never a box; boxes only for objects (cards, dialogs, alerts, fields). | Leaning (Dec 2026) |
| Type: UI scale      | The standard scale. Fixed, 14px base, hand-tuned steps: 12, 13, 14, 16, 18, 21, 24, 28, 32px. Used by components and app screens. | Decided (Dec 2026)    |
| Type: content scale | Fluid, 16px base, larger fluid headings, opted into with `data-type-scale="content"` for long-form and article pages. | Decided (Dec 2026)    |
| Typeface            | Geist for everything, in two weights (semibold headings, regular elsewhere), with Geist Mono for code and data. Chosen by John on 20 Dec 2026 after trying it in Figma. Replaced IBM Plex Sans with Bricolage Grotesque headings. Geist Mono replaced IBM Plex Mono on 1 Jan 2027. More weights may come later. | Decided (Dec 2026)    |
| Brand mark          | Parrot: a macaw's head split down a vertical seam, hood and cut-out face with a ringed eye on the left, beak with the mouth cut out on the right. Drawn by John in Figma. A small cut with a heavier hood serves 16–24px. Ember is only ever the beak. Replaced Ignition (ring and spark) after the rename. Files, construction and what may vary in `brand/README.md`. | Decided (Dec 2026)    |
| The parrot's role   | A supporting motif, never the idea Parley is built around. Keep it to the mark, the blink, the beak, feathers as colour swatches, and small moments. Don't name or explain parts of the system through it. | Decided (Dec 2026)    |
| Data display        | A foundation: number alignment, tabular figures, empty and loading states, data-viz colour. Details decided when the components are built.                                                                                                                         | Leaning               |
| Motion              | Short, tuned transitions on hover, focus, open and close, plus a few signature moments. `duration.fast` (120ms) for colour, `base` (180ms) for small movements, `slow` (240ms) for a signature detail, `unfold` (320ms) for a field's beak, `blink` (480ms) for a select's eye, `speak` (420ms) for something arriving, `hold` (300ms) before showing that something is on its way, `shimmer` (1800ms) for light passing over a skeleton, `wait` (800ms) for one turn of a spinner; `easing.standard`, `easing.enter` and `easing.unfold`. Reduced motion keeps colour fades and drops movement. | Leaning (Dec 2026) |
| Look                | One look carries the identity. Themes were removed (Dec 2026); projects change the tokens in their own copy instead.                                                                                                                                                                            | Decided               |

## Open decisions

These are deliberately undecided. Each one gets settled when real work forces the question.

| Decision                 | The question                                                                                                                                                                             | Revisit when                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Opinionated vs. neutral  | How much visual opinion lives in the system itself, and how much is only Parley's look? Current    lean: opinionated, while learning is the main goal.                                  | A choice in a component or template forces it, or Sparck adopts Parley |
| Density vs. calm         | Where is the line between packing information in and keeping screens calm?                                                                                                              | Building the first data-heavy page templates                                 |
| Colour usage             | What job does each secondary hue do?                                                                                                                                                     | Building labels, chips and the first charts                                  |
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
