# Roadmap

What we want to build into Parley next, and why. Started 19 December 2026, from John's notes on Brad
Frost's AI & Design Systems course.

The course covers more than a design system. It describes the process around one: agreeing what a
product is before building it, keeping AI tools to the system's rules, and learning from real use.
Parley has most of the design system half. The product half is mostly missing.

This isn't a like-for-like copy of Brad's setup. Parley is a learning project with one person working
on it, so each idea has to be useful here or worth learning from. Each job below is its own piece of
work, and the order can change.

## The jobs

### 1. Write a spec for Parley

**Status:** not started

Say what Parley is before building more of it. Turn the [outline](Parley%20—%20design%20system%20outline.md)
into a spec that people and AI tools both read.

- Give it a status. It starts as a draft, and nothing is built from it until a person approves it.
- Add what's missing: non-goals (what Parley is not) and success criteria that can be checked.
- Read Jeremy Keith's [Resilient Web Design](https://resilientwebdesign.com) and decide what Parley should
  take from it. Working without JavaScript is not a goal (John, 19 December 2026).
- Decide whether to add an `AGENTS.md`, so AI tools other than Claude Code find the rules too.

**Done when:** the spec is approved, and it's clear how to write one for a product built with Parley.

### 2. Check the pages people build

**Status:** not started

`npm run prompts` can check one file against Parley's rules, but nothing runs it on new pages, and
custom classes only get a warning. Stylelint doesn't cover the playground's CSS either.

- Give the check a clear name of its own, and have it suggest the fix as well as the fault.
- Run it automatically on the playground, both while AI is working and on pull requests.
- Look at the page in a browser too. The second inspection found layout faults that passed every rule.

**Done when:** a page with a made-up colour or class is caught without anyone remembering to check.

### 3. Add recipes

**Status:** started 25 December 2026. [What a recipe is](recipes.md) is settled as a first version, and Header,
Footer and Showcase are built in code and drawn in Figma. AI tools are told to look for a recipe first.

A recipe is an approved way of combining components, such as a page header, footer or settings section.
Without them, AI tools and people work out the layout each time.

Next, from the website's home page, one at a time with John:

- The opening section: headline, introduction, buttons and a picture.
- How a section opens: a heading with its introduction straight underneath, used five times on that page. It's a
  `Stack` and an existing size, so it may only need guidance.
- A row of links with short descriptions, and numbered steps.
- **Two unequal columns that become one**, such as the home page's words beside a picture. Grid only does equal ones. It
  would use a container query.
- A status label: a word with a colour, such as Confirmed. Six of the nine screens in the [fair test](https://github.com/uxsw/parley-web/blob/main/tests/fair-test/RESULTS.md)
  made their own. It's a component, not a recipe, but it's the gap AI runs into most.

**The page container** is now a component, Container (27 December 2026, see the [decisions log](decisions.md)).

**Header's menu on small screens** is now a component, MainNav (25 December 2026, see the [decisions log](decisions.md)). Its large links suit two to seven places, so a site with more will need another answer.

Also waiting: side navigation for apps, which the Dashboard example still makes by hand, and groups of links in Footer.

**Done when:** "add a footer that recreates what's in the primary navigation" gives a footer made
from Parley, with nothing invented. There's a prompt test for it (`site-frame`), but its answer was written while
building the recipes, so try it in a new session too.

### 4. Build one small real product

**Status:** started. The product is Parley's own website: see the [brief](https://github.com/uxsw/parley-web/blob/main/docs/site-brief.md) and the plan for its
[first slice](https://github.com/uxsw/parley-web/blob/main/docs/site-first-slice.md). Since 2 January 2027 it has [its own repo](https://github.com/uxsw/parley-web), and installs Parley
from GitHub at a version it chooses. That works for a project of John's with Parley's own look. How one with another brand would do it is still open.

Until something uses Parley, we can't tell what it's missing. What the website finds is in its [gap log](https://github.com/uxsw/parley-web/blob/main/docs/site-gaps.md).

- First decide how projects share Parley: how they install it, get updates, and set their own look.
  Parley can't be installed yet (see [decisions](decisions.md)).
- Start the product in its own folder, write its spec, and build it with AI.
- Run the product inspection skill on the result.
- File each problem where it belongs: against the product, against Parley, or both.

**Done when:** the product exists and what it taught us is logged as issues.

### 5. Record how things are connected

**Status:** not started

A knowledge graph is a set of facts stored with the links between them. Parley already records which
token points to which. It doesn't record which components are built from others: Text input, Textarea,
Select and Combobox all use Field, for example.

- Work the links out from the code, so they can't go out of date.
- Add an MCP tool that answers questions such as "what's affected if I change Field?"

**Done when:** an AI tool can answer that question without reading the code.

### 6. Introduce Polly

**Status:** name chosen, not used anywhere yet. It can happen at any time, and doesn't depend on the
other jobs.

Polly is the name for Parley's knowledge: the guidance, tokens and context built up over time. MCP is
only how AI tools reach it today, and that technology will change, so the name isn't tied to it. See
the [decisions log](decisions.md) for why.

- Decide where the name appears, such as the MCP server, the search page ("Ask Polly") and the docs.
- Say what Polly is in one sentence, so people and AI tools describe it the same way.

**Done when:** the name is used in each place we chose.

### 7. Learn from how Parley is used

**Status:** not started. Needs job 4 first, so there's a product to learn from.

Polly knows what Parley offers, but not what gets used or where it falls short. This job adds both, so
what Polly knows grows with each project.

- **What the code shows.** Scan each project and count the components and tokens it uses, and the
  custom styles it needed instead. The idea comes from Brad's
  [Eddie Reporter](https://www.npmjs.com/package/@brad-frost-web/eddie-reporter). It reads code only and
  collects nothing about the people using the product.
- **What people say.** A scan can't tell you why something didn't work. Give each project one simple
  way to log a gap or problem against Parley, such as a GitHub issue with its own label.
- Let Polly answer from both, for example "which components has nobody used?"
- Start with a script that writes a file. Sending reports automatically can wait until there are
  enough projects to need it.

**Done when:** a change to Parley is made because of something a project showed us, and the
[decisions log](decisions.md) says so.

### 8. Make the case for AI and design systems

**Status:** built (1 January 2027), from the [spec](https://github.com/uxsw/parley-web/blob/main/docs/site-pages.md): the home page is a case study for people who work on design systems,
Components is a catalogue, and Evidence has the detail. John's idea. They're live, and John still needs to check them with VoiceOver.

**Done when:** they're live, every claim links to its proof, and someone who works on design systems has read the home page and said what they took from it.

### 9. Look into ideas from Waypoint

**Status:** not started. Each one needs a closer look before we decide, and "no" is a fine answer.

[Waypoint](https://loumanning.com/explorations/waypoint) is Lou Manning's design system, from the same course. These are the ideas
that could add something to Parley, most useful first. It also has things Parley already does, such as written principles, reduced
motion and a skill for reviewing components.

| Idea | What Parley has now | What to find out |
| --- | --- | --- |
| **Prove the guidance works.** Run the same prompts with and without it, and compare | Prompt tests, which only check answers made with Parley | Does Parley make the difference? It would also be evidence for job 8 |
| **Find the gaps in guidance.** Look for anything vague or contradictory that would make AI guess | Written guidance. The last inspection found two pairs that disagree | Does a review of Button's guidance find real problems? |
| **[Inclusion review](https://loumanning.com/explorations/waypoint/inclusion-review).** Check for other languages, reading directions and cultures before launch | Styles that flip for right-to-left, and built-in words you can replace. But Radix isn't told the direction, and number formats are fixed to English | Would a skill help, or is a short checklist enough? Start with longer text and right-to-left |
| **Component health at a glance.** A score for each component | Evaluations, one at a time, and a dashboard planned for the website | Can the dashboard show them? |
| **[Backport shortlist](https://loumanning.com/explorations/waypoint/backport-shortlist).** Ideas from an experiment, ranked by value and effort | Proposals, and the website's gaps, which count how often something comes up | Would ranking by value and effort help choose what's next? |

**Done when:** each idea has a yes or no, with the reason in the [decisions log](decisions.md).

### 10. Try generative UI

**Status:** not started. John's idea (1 January 2027), and promised as "next" on the home page.

Generative UI means AI puts a screen together while someone waits, in answer to what they asked. It should only choose from Parley's
components, and never write code of its own. Google's [A2UI](https://a2ui.org) is one way to do it.

- Start with one small example, such as answers on the Ask page that can include a real table or component.
- Check what it makes as it makes it: accessible, on-brand, and quick enough to wait for.

**Done when:** someone can ask a question and get a working screen made only from Parley, and we know how often it goes wrong.

## Refining the components

**Status:** started 20 December 2026. Select is done in code and Figma, and Combobox was added with it. Alert is done
in both too. So is Card (see the [decisions log](decisions.md)).

John is going through the components one at a time, not as one overhaul. Decisions that reach beyond
the component being worked on are noted here, and picked up when each one's turn comes.

- **Form fields become 44px tall by default**, from 36px (John, 20 December 2026). Select,
  Combobox and TextInput are done. Textarea has no height to match, and now has the same corners,
  read-only style and hover. That's every field.
- **16px text on touchscreens**, so Safari on iPhone doesn't zoom in. TextInput and Textarea have it.
  Combobox still needs it.
- **A button beside a field drops when an error appears**, by about 28px, because the row lines up with the
  bottom of the error message. The search page works around it in its own CSS. It needs one answer for every field.
- **A character count on TextInput.** Textarea has `characterLimit`. Move it into Field if a short answer
  needs one too.
- **A waiting state on a field**, for checks that go to a server, such as whether a username is taken.
  Button now has `loading`, with a spinner they could share. A Switch that is slow to save needs one too.
- **Dialog's saving example** still changes its button to "Publishing…". It should use Button's `loading`
  beside `busy`.
- **A softer focus ring on every field.** John prefers a pale ring that touches the edge to an outline (28 December
  2026). PromptField has it. Decide for the
  other fields together, and check the contrast: a ring that pale can't be the only sign of focus.
- **Button order in page forms.** Dialogs have the main action last, at the end of the row (John, 23 December
  2026). Forms on a page still have it first, at the start. Decide whether they should match when Button's
  turn comes.
- **More for Menu**, when something needs it: submenus, items you tick, keyboard shortcut hints, a right-click
  menu, and a split button.
- **One set of list styles.** Select, Combobox and Menu have lists that look the same. Select's styles are used
  by Combobox, and Menu has its own. Decide whether to share them when Select's turn comes again.
- **Disabled options in Select and Combobox** are almost invisible on the brand surface: pale ember on
  white. Menu has the fix, `color.field.text-disabled`.
- **Button's icons are bigger in Figma** (20px) than in code (about 17px), so a button with an icon is about 3px wider
  there. Found while drawing Menu.
- **A focus ring on Select and Combobox options.** Only a pale fill marks the one with keyboard focus. Menu's items have a
  ring too.
- **Stat isn't finished.** It's built in code (2 January 2027). Next: draw it in Figma and sync its variables, once John has approved it in Storybook. Then
  use it on the website's home page, with pictures drawn there from the [Illustration](illustration.md) guide.
- **More for Stat**, when something needs it: a change since last time, such as "+12%", and a much larger size, as on the inspection page.
- **More space between columns with no box.** 24px suits cards, which have padding. Ruled items have none, so their lines nearly touch. Try
  48px, as `column-gap.xl`. "The parts that aren't buttons" on the home page is where to check it. Stat already uses 48px, from its own token.
- **Four items in a Grid** can fall as three and one. It could go from four to two instead, if it looks wrong often enough.
- **Grids still made by hand:** the playground's, and those in the Storybook examples. Move them to Grid when next working there.
- **More for Accordion**, when something needs it: only one row open at a time, a prop to open rows from a page, and rows that
  are headings.
- **A quiet button's hover in a tinted Table row** can't be seen on the inverse and brand surfaces, because the two colours are the same.
  Table's second evaluation found it (1 January 2027). Give one of them a different colour there, which John picks, then check
  every surface. The tint was made neutral to avoid this, so update that entry in the decisions log too.
- **More for Table**, when something needs it: sorting by a column (the most likely), selecting rows, headings and a first column that stay in
  view, and a compact size.
- **A status tag**, such as Building or Failed, isn't built. The Dashboard example and the inspection page each make their own.
- **A drawer**, for details people want beside the page, isn't built. Dialog always blocks the page. A panel from the side
  was also tried for the main menu, and would suit an app's long navigation on a phone.
- **A settings row**, with the label at the start and the switch at the end, isn't built. Switch has its label
  after it, like Checkbox and RadioGroup.
- **Cards you choose from**, such as plans or payment methods, aren't built. They are radios or
  checkboxes that look like cards, so they belong with RadioGroup and Checkbox.
- **Conversations with AI.** PromptField is for one question at a time. For more, decide how a phone's keyboard starts a
  new line, because Enter sends there too, and whether the question clears when it's sent.
- **More for AiAnswer.** Buttons to copy an answer or say if it helped, small links to numbered sources (the Ask page has its
  own), and headings, tables or blocks of code inside one. Add each when something needs it.
- **A Popover component**, for a small panel that opens from a button, isn't built. Only AiLabel needs one, so its panel is
  part of it. If something else does, take Popover out of AiLabel.
- **Skeletons for more than text**, such as pictures, avatars and whole cards, aren't built. Nothing needs them yet. A card
  can load its text with Skeleton.
- **A segmented control**, for choosing between views or a few values, isn't built. It looks like tabs but
  acts like radios, so it would be a component of its own.
- **Right-to-left pages.** Radix components need to be told the direction, and Parley doesn't pass it on yet.
- **The seam** isn't used by any component since Alert and Card changed. Decide whether to keep it.
- **The blink** is good enough for now, and could be refined.
- **Untested by a person:** Button, Dialog, Link, Switch, RadioGroup, Checkbox, Tabs, TextInput, Textarea, Select, Combobox, Menu, MainNav, Alert, Card, Accordion, Table, Stat, Grid, Frame, Skeleton, AiLabel, PromptField, AiAnswer, Header, Footer and Showcase in Safari and Firefox, on a phone, and with a screen
  reader.

## Paused: a way of working

**Status:** paused on purpose (19 December 2026). Understand it properly before adopting any of it.

Brad's `bfw-process` is a set of phases, checks and templates that every project of his follows. A copy is
published in the [course resources repo](https://github.com/Brad-Frost-Web/ai-design-systems-resources/tree/main/.bfw-process).
It has no licence, so learn from it and write our own rather than copying its files.

Questions to answer when we come back to it:

- What does each part do, and what problem does it solve?
- Which parts help one person, and which only help a team releasing packages?
- Which of Parley's rules are enforced by a check, and which are only advice?
- Should it have its own repo? Brad's serves many projects, with and without his design system. Parley's
  rules stay here until a second project needs the same way of working.

**Come back to it when** the course is finished or job 4 starts, whichever is first. Decide about a separate
repo when a second project starts using Parley.

**Until then:** keep rules about how we work apart from rules about Parley itself, as `CLAUDE.md` does now,
so they're easy to move. Jobs 1 and 2 can go ahead without it.

## What Parley does differently

| Brad's setup | Parley | Why |
| --- | --- | --- |
| Eddie is installed as published packages | One Parley shared by John's projects, not built yet | Today the only way to use Parley is to copy it. Job 4 changes that |
| The process is a separate repo, installed into each project | The rules live in this repo | Only one project uses them so far. Split them out when a second needs the same process |
| WCAG 2.1 AA | WCAG 2.2 AA | Set in the first outline |
| Mostly HTML, CSS and JavaScript, with Eleventy | React over plain HTML and CSS classes | The CSS works without React. Parley is used with JavaScript, so working without it isn't a goal |

## Not now

- **A store of personal context, like Brad's BF Brain:** the design foundations and decisions log do
  enough of this for now.
- **Nuxt:** Brad's choice for larger apps. It isn't relevant to Parley.
