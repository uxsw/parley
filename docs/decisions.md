# Decisions

A running log of decisions on design proposals (see `docs/proposals.md`). Each proposal's code is
deleted once it's decided, so this is where the reasoning lives on, including for rejected
ideas, so they aren't explored again blind.

Newest first. AI tools can look entries up ([how](mcp.md)), so each has a status. When a new decision changes an older one, update
the older one's status too. One entry per proposal:

```md
## <Proposal title> (<yyyy-mm-dd>)

- **Status:** Stands. | Changed by "<title>": what is different now. | Replaced by "<title>".
- **Question:** the question the proposal asked
- **Outcome:** Replace | Variant | New component | Reject
- **Why:** a few sentences
- **Changed:** what was added or changed in the system, with links (or "nothing")
- **Figma:** link to the frame or branch
```

## Stat, a key figure with a few words (2027-01-02)

- **Status:** Stands.
- **Question:** What do people use for a few numbers worth stopping at, such as the facts that open a page or a dashboard?
- **Outcome:** New component, Stat, with a StatGroup that lays them out. John chose pictures that count from four directions, and agreed the scope.
- **Why:** the home page's five facts looked exactly like the text-only items further down, and the website's gap log had a large figure
  three times. Only the home page will use it for now. It was built anyway, because dashboards are what Parley is for.
- **With or without a picture:** a picture goes on top, and without one there's a single line above, as the website had. Both were kept
  because John likes the line.
- **48px between figures with no picture.** Nothing boxes in a ruled figure, so at 24px the lines nearly touched.
- **A line between figures with pictures,** down a 32px gap. John asked for it after seeing Stat on the home page with 24px and no line: the
  picture and the words below it didn't hold together. It's the same line that goes above a figure with no picture.
- **One row or a list, never in between.** Five figures in a Grid fall as four and one. The group counts its figures, and only makes a row if it
  has room for them all.
- **The look:** no beak, because they come in sets. The figure is always the normal text colour: never green or red for good or bad.
- **Where it differs from the guides:**
  - Modern Web Guidance has each card respond to its own width. Here the group decides, because a figure on a phone can be wider than one in a
    row of five.
  - 02UI has no component like this.
- **Left out:** changes such as "+12%", numbers that count up, and a much larger size, which the inspection page's score would need.
- **Changed:** [Stat](../src/components/Stat/Stat.guidance.md). Grid's guidance now points to it.
- **Figma:** drawn on a page of its own, with its variables synced. `StatGroup` holds six figures and shows three, with switches for the
  rest, so nobody has to detach it. Each picture sits in a frame that holds its 16:9 shape, because swapping a picture drops Figma's own
  ratio lock.

## A style for illustrations (2027-01-02)

- **Status:** Stands.
- **Question:** The wall of components on the home page has a style of its own. Should other pictures be able to use it?
- **Outcome:** Yes, written down as [Illustration](illustration.md), with ten example drawings. Agreed by John, after seeing it tried four
  ways on the home page's key figures.
- **Why:** nothing recorded the style, so each new picture would have been a fresh guess. The figures also showed that colour was all
  in the hero and nowhere else.
- **Count when you can:** where there's a number, the picture is made of that many marks. John chose this over symbols for the key
  figures.
- **Colours come in sets of four,** so nobody picks single colours. Damson, red and green are left out, because they already mean
  something beside a number.
- **Rules, not a library:** pictures live with the page that shows them. Components only leave a space for one.
- **Changed:** [Illustration](illustration.md), which AI tools can look up too, and a pointer in the
  [design foundations](design-foundations.md).
- **Figma:** nothing yet. The drawings are only in code.

## The website has its own repo (2027-01-02)

- **Status:** Stands.
- **Question:** Should Parley's website stay in the same repo as Parley?
- **Outcome:** No. It moved to [parley-web](https://github.com/uxsw/parley-web), with its history. Decided by John directly.
- **Why:** anyone taking a copy of Parley also got a website that had nothing to do with them, and had to work around it.
- **What stayed:** Storybook, the MCP server and search, including the search page. It searches Parley's docs and is built with its
  components, so anyone's copy can use it.
- **How the website gets Parley:** it installs it from GitHub, at a version that only changes when someone updates it.
- **Addresses:** the website has `parley.johncowen.co.uk`, and forwards Storybook, search and the MCP server to this repo's own Vercel project.
- **What it costs:** a change to both takes two steps, Parley first and then the website. The website reads some of Parley's files by
  path, so moving one can break its next update.
- **Changed:** `www/`, the 404 page, the fair test and the website's plans moved. Older entries here that name those files mean the
  ones in the website's repo. New decisions about the website go in [its own log](https://github.com/uxsw/parley-web/blob/main/docs/decisions.md).
- **Figma:** nothing

## AI tools can look up decisions (2027-01-01)

- **Status:** Stands.
- **Question:** AI tools could read Parley's guidance through the MCP server, but not why it says what it says. Should they be
  able to read this log?
- **Outcome:** Yes, with a lookup of its own, `find_decisions`. John's decision, while rewriting the home page.
- **Why:** AI can't follow reasoning it can't see. The log had been left out because it mixes old thinking with what is true now.
- **How old thinking stays old:** every entry now has a status: stands, changed or replaced. The lookup gives it first, and names the
  later decision. `npm run ai-docs` fails if an entry has no status, or names a decision that doesn't exist.
- **Kept apart from the guidance:** `search_docs` and the search page still leave the log out, so a question about how to use
  something is never answered with history. If a decision and the guidance disagree, the guidance is right.
- **What it costs:** whoever adds a decision has to mark the older ones it changes. Nothing can check that they did.
- **Changed:** `mcp/`, `scripts/decisions.js`, every entry here, and [the MCP server's guide](mcp.md).
- **Figma:** nothing

## Geist Mono for code and data (2027-01-01)

- **Status:** Stands.
- **Question:** Should code and data stay in IBM Plex Mono, now that everything else is in Geist?
- **Outcome:** Geist Mono. Decided by John directly. It replaces "IBM Plex Mono stays for code and data" in
  "One typeface, Geist, in two weights" below.
- **Why:** Plex Mono was chosen to go with IBM Plex Sans, which has gone. Geist Mono is drawn to go with Geist.
- **Changed:** the `font-family.mono` primitive, which AiLabel, the counts in Tabs and the group headings in Select follow.
  Storybook, the playground, the website and the Ask page load it. The last two hadn't loaded a monospace font before, so
  they showed each visitor's own.
- **Figma:** updated (2027-01-01): one variable, `font-family/mono`, which the AI label, AI answer, Prompt field, Select and Tabs
  pages follow.

## Table, rows of the same details to compare (2026-12-30)

- **Status:** Stands.
- **Question:** What do people use when every item has the same details, and they need to compare them?
- **Outcome:** New component, Table, with a TableHeader and TableCell for what goes in its rows. Scope agreed by John.
- **Why:** Card and Grid both said "use a table", and there wasn't one. The article page and the Dashboard example had each made their own.
- **A real HTML table,** with ordinary `<thead>`, `<tbody>` and `<tr>` between the parts. Screen readers already know how to move through
  one, and there's less to learn than a list of columns and data.
- **A caption is required,** because it's the table's name. `hideCaption` hides it when a heading above says the same.
- **The look:** hairlines, with a darker one under the column headings. No box, stripes or beak.
- **Only rows with a link or quiet button are tinted on hover.** Tinting every row suggests they can all be pressed. Rows with an outlined
  button or a field aren't tinted either: the outline would only reach 2.9:1 on the tint, a Select's fill only 1.03:1, and they
  stand out already. In forced colours, where tints are lost, the row gets an outline instead.
- **The tint is neutral, not petrol** as the Dashboard's was. A quiet button's own hover is the same petrol, so it disappeared.
- **Small screens:** in a space narrower than 24rem the table scrolls sideways in its own box. In a wider one, text wraps to fit. The box
  is only a Tab stop when there's something to scroll, as in Dialog.
- **Where it differs from the guides:**
  - Modern Web Guidance turns rows into cards on a phone. We don't, because people couldn't compare down a column.
  - It also keeps the headings and first column in view. Ours scroll, because a fixed column takes up much of a phone and our tables are short.
  - It calls the scrolling box a `region`. We use `group`, as Dialog does, so that every table isn't a landmark.
  - It prefers a shadow at the edge of a table. We fade it, as Tabs does, because shadows are for things that float.
  - 02UI has striped, compact and selectable tables. Nothing needs them yet.
- **Left out:** sorting, selecting rows, fixed headings, a compact size and merged cells.
- **Changed:** [Table](../src/components/Table/Table.guidance.md), the article page and the Dashboard example, whose own styles are gone.
- **Figma:** drawn on [its own page](https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=200-366), and its variables are
  synced. It uses Figma's grid, so columns and rows line up as they do in code. A Figma row component could only have equal columns.

## Accordion, rows that open to show more (2026-12-30)

- **Status:** Stands.
- **Question:** What do people use when a page has several sections, and most only need one or two of them?
- **Outcome:** New component, Accordion, with an AccordionItem for each row. Scope agreed by John.
- **Why now:** only the inspection page needs it, and we usually wait for two places. The inspection listed it as missing, and the
  hand-made version gave us a real example to build from.
- **Built on the browser's own `<details>`,** not Radix. It works before JavaScript has loaded and in plain HTML, the browser's Find
  looks inside closed rows, and a link to something in a row opens it.
- **What that costs:** rows can't be headings, because some screen readers ignore a heading inside one. So the guidance says to use
  real headings for the main sections of a page.
- **The look:** hairlines and no box, no beak, and a plain arrow before the title that turns. The eye that blinks belongs to Select and
  Combobox. A row is tinted on hover, not underlined, because an underline means a link.
- **AccordionItem, not a list of `items`** as Tabs has. What a row opens to is often long, and Astro pages can only pass
  that as children.
- **Where it differs from the guides:**
  - Radix moves between rows with the arrow keys. Modern Web Guidance says not to, because people scroll with them, and we agree.
  - Modern Web Guidance adds a fix for content that jumps as it slides (`contain: layout`). Ours has no outer margins, so it isn't needed.
  - 02UI offers a version where only one row stays open. Modern Web Guidance advises against it, and nothing needs it.
- **Browsers:** rows slide open in Chrome and Edge. Elsewhere they open at once.
- **Fixed in Button:** a button kept its hover fill whenever it had `aria-expanded`, so Close all looked stuck. Now only a button
  that opens a menu does (`aria-haspopup`), as was intended.
- **Left out:** one row open at a time, disabled rows, accordions inside accordions, and a prop to open rows from a page's own code.
- **A form can still open a row** that has a mistake in it, with a `ref`. The content now shows at once as a row opens, because focus
  couldn't move into it while it was sliding.
- **The rows have a box of their own** (`pl-accordion__rows`), so the gap under Open all isn't a margin. Figma was already drawn that way.
- **Changed:** [Accordion](../src/components/Accordion/Accordion.guidance.md), and the inspection page, which uses it. On a wide screen,
  each station's summary is now under its name instead of beside it.
- **The arrow stays on the left,** next to the title it opens, so the end of the row is free for its details. Agreed by John.
- **Figma:** drawn on [its own page](https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=194-109), and its variables are synced.

## Three token layers, and no themes (2026-12-30)

- **Status:** Stands.
- **Question:** Are Parley's tokens more complicated than they need to be?
- **Outcome:** Yes. Themes are gone, and four layers are now three: primitive (what values we have), semantic (what each is
  for) and component. The plan always said three. Decided by John.
- **Why themes went:** nothing used them. A project with another brand takes a copy and changes its tokens. Supporting a second
  brand also needed an extra step in every colour, and a themed section still got an ember button.
- **`color.emphasis`, `color.link` and `color.page` are gone.** They were primitives that pointed at other primitives, so that a theme
  could change a choice. The main button now goes `button.bg.primary` → `color.action.primary.background` → `color.brand.600`.
- **Foundation is part of semantic.** Its spacing and font sizes, and the two heading tokens, say what a value is for, so they were
  semantic already. Every token kept its name.
- **Surfaces stay, and keep their name.** They were never the problem: a surface is a kind of section, not a brand.
- **What it costs:** two brands can't share one codebase, and a choice such as the main button's colour is changed in each surface
  file. To bring themes back, start from the commit before this one.
- **So it stays simple:** the build now fails if a primitive points at another token, or a semantic token at anything but a primitive.
- **Nothing looks different.** All 867 remaining tokens have the same value as before, on every surface.
- **Left alone:** the Sass module is still called `fd.`, for every token that isn't a colour. Renaming it would affect anyone writing
  Sass with Parley. Components still use scales such as `radius.md` directly: only colours change from surface to surface.
- **Changed:** [token architecture](token-architecture.md), [Make Parley your own](rebranding.md), principle 3 in the
  [design foundations](design-foundations.md), and every token file except the components'.
- **Figma:** the variables now sit in three collections: Primitives, Semantic and Components.

## The Ask page uses the AI look (2026-12-29)

- **Status:** Stands.
- **Question:** Does the AI look work on a real page, with real errors, a password and answers that can be stopped?
- **Outcome:** Yes. The page uses PromptField and AiAnswer, and needed no change to either.
- **Stop reaches the AI.** Before, leaving the page didn't reliably stop the AI, so it could go on writing, and costing money. Now
  ending the request stops it.
- **An answer that breaks off is kept** and marked unfinished. A lost connection used to look like it was still writing, forever.
  If AI declines part of the way through, its words are removed instead.
- **People without the password** see the prompt field, but are never told that AI is writing, because it isn't.
- **A suggestion moves focus to the question** above the answer, not to the field, which on a phone would open the keyboard over it.
- **Three suggestions, not five,** as PromptField's guidance says, and short enough for one line on a phone.
- **Not decided:** whether the page is called "Ask Polly". It's still "Ask Parley", which the website links to by name.
- **Changed:** `site/SearchPage.tsx`, `mcp/ask.js`, `mcp/node.js`, `vercel.json` and [the search page guide](search.md).

## AiAnswer, what AI wrote (2026-12-28)

- **Status:** Stands.
- **Question:** How do people know they are reading something AI wrote, from the moment they ask until it ends?
- **Outcome:** New component, AiAnswer: Card's shape with a thin gradient edge that never moves, an AI label, and a reminder in
  plain text from the first word. Scope agreed by John.
- **Failed is new.** The proposal had waiting, writing, done and stopped. An answer that breaks off part of the way through now keeps
  what was written and says so. With no first word at all, the page shows an Alert.
- **`about` is required,** so every answer says how it was made.
- **Not a Card with an option.** It has stages, a label and a reminder that a Card never needs, and the gradient must not be
  something any Card can turn on.
- **Faults fixed from the proposal:** a long name in code pushed everything out of the box on a phone, and paragraphs and lists had
  no space between them.
- **The page announces it,** not the component. A live region has to be on the page before it changes, and reading out words as
  they arrive would be overwhelming. Advice elsewhere varies, but short messages at the start and end are the usual choice.
- **Left out:** buttons to copy, rate or try again, sources, headings, tables and blocks of code. Nothing needs them yet.
- **Changed:** [AiAnswer](../src/components/AiAnswer/AiAnswer.guidance.md). The [AI look proposal](../proposals/ai-look/proposal.md) uses
  it, and has no styles or tokens of its own left.
- **Figma:** its 21 variables are synced, and it has its own page, checked against Storybook. The answer is one text layer there, so
  code in it has no tint.

## PromptField, where people ask AI (2026-12-28)

- **Status:** Stands.
- **Question:** What does the field for asking AI something look like, and how does it work?
- **Outcome:** New component, PromptField: round ends, a gradient edge, the letters "AI", and a round send button that becomes
  Stop. It grows to six lines. Scope agreed by John.
- **Focus:** the pale ring John chose has only 1.3:1 contrast on light surfaces, so the gradient edge now gets 2px thicker, not 1px.
  The edge has at least 4.5:1 on the field and does the work, and the ring stays soft. John chose this over a darker ring. On the
  brand surface the field and its edge are both pale, so the ring does the work there. It's white, not the proposal's dark
  ember, which had 2.3:1 in a card.
- **Names:** `onSend`, not the proposal's `onSubmit`, because names like that are kept for the browser's own events. `onStop` is
  required, so nobody can build one that can't be stopped.
- **Its own send button:** not a Button, as with the buttons in TextInput. On the brand surface it sits on a white field, where
  Button is white.
- **Left out:** disabled, a character limit, attachments and conversations. Nothing needs them yet.
- **From the guides:** Modern Web Guidance has a way to grow the field in older browsers. Ours keeps one line there, which
  scrolls. Its check for Enter in Japanese and Chinese typing is in.
- **Changed:** [PromptField](../src/components/PromptField/PromptField.guidance.md), `color.ai.edge`, `halo`, `field` and `send` on
  every surface, `duration.sweep` and `duration.flow`, and the icon roles `send` and `stop`. A contrast check can now be limited to
  some surfaces. The [AI look proposal](../proposals/ai-look/proposal.md) uses the real field.
- **Figma:** its 38 variables are synced, and it has its own page, checked against Storybook. `Icon/send` and `Icon/stop` are
  on the Icons page. The plain AiLabel's hidden outline showed in copies of it, so it now uses `color/transparent`.

## AiLabel, the letters that mean AI (2026-12-28)

- **Status:** Stands.
- **Question:** How do we mark something as AI, and let people find out how it was made?
- **Outcome:** New component, AiLabel: the letters "AI" in a round damson badge. With an explanation it's a button that opens
  a small panel. Without one it's only a mark. Scope agreed by John.
- **Telling them apart:** the button always has an outline, and the mark never does. In the proposal the outline only showed
  under the pointer, so nothing said it could be pressed. If people still miss it, try a small icon next.
- **Hover:** a slightly deeper tint. Swapping the two colours felt abrupt to John, even slowed to 180ms, so the swap is kept for
  when the explanation is open.
- **How it opens:** with the browser's own popover, as MainNav does, so it works in plain HTML. The proposal used Radix, which kept
  Tab inside the panel with nowhere to go.
- **Where it differs from the guides:** 02UI says a badge should never be pressable. Carbon's AI label is, and we agree with
  Carbon. Carbon has seven sizes, and ours has one. Modern Web Guidance opens small explanations on hover too. Ours only opens
  when pressed, so nothing covers an answer by accident.
- **Browsers:** one that can't place the panel beside the label shows it in the middle of the screen.
- **Changed:** [AiLabel](../src/components/AiLabel/AiLabel.guidance.md), and `color.ai.background`, `background-hover` and `text` on every
  surface. The [AI look proposal](../proposals/ai-look/proposal.md) uses it.
- **Figma:** drawn on its own page, with `explanation` for whether it's a button, and its panel as a separate part. All 32
  variables are synced.

## Skeleton, for text on its way (2026-12-28)

- **Status:** Stands.
- **Question:** What should people see while text is on its way, such as an answer from AI?
- **Outcome:** New component, Skeleton. Lines of text only, with a `lines` setting. It holds its space at once, and the lines
  appear after 0.3 seconds, so quick answers don't flash.
- **The movement:** a band of light passes over the lines, chosen by John. Claude had suggested a fade, because the light
  is drawn with a gradient and a gradient means AI. John's answer was that people see a band of light, not a gradient. So the
  rule is about what people see, and the light is always neutral.
- **Why not Button's spinner:** it's for something a person started, and it doesn't hold any space.
- **Where it differs from the guides:** Modern Web Guidance turns the real content into grey shapes, which can't be done
  with an answer that isn't written yet. It draws the light with a background fixed to the window. Ours moves a layer instead,
  which is less work for the browser and suits a small area. 02UI builds in a hidden "Loading" label. Ours leaves the words
  to the page, because screen readers often miss a message that arrives with its element.
- **Contrast:** the lines are 1.5:1 or more against the page and cards. 02UI asks for 3:1, but these are decoration, and
  words say what is happening.
- **Changed:** [Skeleton](../src/components/Skeleton/Skeleton.guidance.md), `color.loading.*` on every surface,
  `duration.hold` and `duration.shimmer`. The [AI look proposal](../proposals/ai-look/proposal.md) uses it.
- **Figma:** drawn, and its variables are synced (2026-12-28): https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=152-151. The light is drawn halfway across. A Card in
  Figma only takes text, so a loading card can't be made from the two yet.

## AI has a look of its own (2026-12-28)

- **Status:** Stands.
- **Question:** Should Parley have its own look for asking AI something, and for what AI writes?
- **Outcome:** New components: Skeleton, AiLabel, PromptField and AiAnswer. Accepted by John after two rounds.
- **Why:** More products will have AI in them, and people should always know when they're using it. The Ask page
  looked like any other search, and only mentioned AI once an answer had finished.
- **What was settled:** a gradient that means AI and nothing else, on the edge of the prompt field and of an answer.
  A field with round ends and no beak. A soft focus ring in place of an outline with a gap. The letters "AI", with no
  sparkle icon, because research disagrees on whether people link one to AI. Never a model's name. One question at
  a time, not a conversation.
- **Polly stays** as the name for asking Parley's own knowledge base. The components only say "AI", so any product
  can use them.
- **The case against:** the foundations ruled out gradients, and rightly: they date quickly and most mean nothing.
  This one is only allowed because it has a single job. If it spreads, it stops working.
- **Changed:** "Talking to AI" in the [design foundations](design-foundations.md), and damson's job in the
  [token architecture](token-architecture.md). No component yet. They're built one at a time, so the
  [proposal](../proposals/ai-look/proposal.md) stays as the reference until the last one is done, then it's deleted.
- **Figma:** nothing yet. Each component is drawn as it's built.

## A page's content goes in Container (2026-12-27)

- **Status:** Stands.
- **Question:** Header and Footer share a page width and edge spacing. How should what's between them line up, without
  each site writing its own CSS? And is 20px at the edges right on a phone?
- **Outcome:** New component, a layout primitive called Container. The edges are 16px on a phone, down from 20px. The
  widest is still 90rem, with up to 48px at the edges.
- **Why:** The width was already right: 1344px of content, against 1232 to 1408px on Stripe, Linear and Garden. Only
  Parley's own CSS could use it, though. 16px gives phones a little more room for content, and it's what Garden, Stripe
  and Chakra use. John would consider 8px, so look at it again on real pages. There are no width options, because nothing needs one
  yet. The closest references are Chakra's Container and Braid's PageBlock.
- **Changed:** Container, and `main-nav.padding.inline-min`, so the open menu keeps lining up with the logo. The website and
  the Article example use Container, and their own versions are deleted. So is the website's one-column page, which nothing used.
- **Figma:** nothing for Container: use auto layout. The new `main-nav` padding is synced, and the phone-sized Header, Footer and
  menu drawings have 16px edges (2026-12-27).

## Tailwind is not used (2026-12-27)

- **Status:** Stands.
- **Question:** AI tools are brilliant at Tailwind, because they've seen so much of it. Why doesn't Parley use it?
- **Outcome:** Stick with Parley's own SCSS and BEM class names. Agreed at the start (3 December 2026), and
  written down now.
- **Why:** It's easier to read when components, layouts and recipes have their own `pl-*` class names. You can
  find the styles, understand what they do, and see the scope of impact if you change them. AI tools mostly use
  Parley's components, so they rarely need to write CSS at all. Look at this again if people stop reading the
  code and leave the CSS entirely to AI.
- **Changed:** nothing
- **Figma:** nothing

## The home page's main headline (2026-12-27)

- **Status:** Stands.
- **Question:** Does the home page need a headline larger than Parley's type scales go? It grew from 48 to 96px, with its own line
  height and letter spacing.
- **Outcome:** No. It uses `font-size.5xl` on the content scale, 40 to 67px, with its introduction 12px below, the same as an
  article's title. Chosen by John, who compared it with the old size and `4xl` on the real page.
- **Why:** the wall of components leads the page, and a 96px name competed with it.
- **The case against:** Carbon's headline is about 95px on the same screen. Look again if a page has no picture to lead it.
- **Changed:** the home page. Parley doesn't need a display size, so that gap is closed.
- **Figma:** nothing to change.

## How a section opens (2026-12-27)

- **Status:** Stands.
- **Question:** Should the home page's section openings, a large heading on the left and its introduction on the right, become
  part of Parley?
- **Outcome:** Reject. The introduction goes straight under its heading, 8px below. Decided by John.
- **Why:** John didn't recognise the pattern, and there was no reference for it: it came with the first version of the page.
  Carbon, Cedar, Garden, Anthropic, Linear and Stripe don't open sections that way either. Our introductions are a
  sentence or two, too short to hold a column of their own.
- **The size:** `font-size.3xl` on the content scale, 28 to 38px. John compared it with 2xl and 4xl on the real page.
  The headings had been up to 60px, with their own line height and letter spacing.
- **Changed:** the home page, and the article page's title, introduction and date. The article keeps its contents list beside the
  words, which is a familiar way to lay out a long page. Its title is larger, so its introduction sits 12px below.
- **Figma:** nothing to change.

## Rows of buttons, and `align` on Stack (2026-12-27)

- **Status:** Stands.
- **Question:** Should Parley have a recipe or component for laying out buttons? The home page had its own class for it.
- **Outcome:** Neither. A row of buttons is always `Stack direction="row" gap={3}`. Suggested by Claude and agreed by John.
- **Why not a recipe:** recipes arrange part of a page. This is one Stack, and what matters, order and emphasis, is in
  Button's guidance.
- **Why not a component:** it would be Stack under another name. Look again if two real places need more than spacing, such
  as buttons that stack at full width on small screens.
- **Changed:** Button's Layout guidance is firmer, and the home page's `.site-acts` is gone. Stack gained `align`, which
  replaces the inline style that lined a button up with a field.
- **Figma:** nothing. Stack is auto layout there.

## Select on dark and brand surfaces (2026-12-26)

- **Status:** Changed by "Three token layers, and no themes": themes are gone, and so is `color.emphasis`. The
  colours stand.
- **Question:** Select's fill vanished inside a Card or Frame on the inverse and brand surfaces, because it was the same colour as
  theirs. What should it be? Combobox shares the fill, so it had the same fault.
- **Outcome:** dark petrol on inverse, and a deeper ember on brand. Suggested by Claude and agreed by John.
- **Why petrol:** Select is already a petrol tint on the light surfaces. The next grey up would have shown too, but it's the
  colour of a disabled field.
- **Why not the darkest petrol:** it's as dark as a card there, so only its hue would set it apart.
- **Changed:** `color.field.choice` and `choice-hover` on both surfaces, so Select looks different there even outside a card. New
  primitives: `color.petrol.750`, a half step that keeps placeholder text at 4.5:1 on hover, and
  `color.emphasis.on-dark.tint`, so a theme can change the fill.
- **So it can't come back:** the token build now fails if the fill matches a raised area, on any surface. A new story shows Select
  in a card on all four.
- **Figma:** the drawings don't change, as they only have the default surface. The two new primitives aren't there yet.

## Showcase, and the frame around its examples (2026-12-26)

- **Status:** Stands.
- **Question:** How should Parley show things to look at or try, each with a heading and a few words below?
- **Outcome:** New recipe, Showcase, and a new component, Frame. John compared five looks for the frame and chose a white area
  with a hairline above and no other border, for both sizes.
- **Why a recipe:** the home page did this twice, each with its own CSS and look, and the Button page needs it too. It
  also lets Grid stay simple: Showcase sets its own space between rows, so each caption stays with its example.
- **Why Frame is a component:** a recipe can't have a look of its own, and none of its parts had this one.
- **The looks that weren't chosen:** a full outline, which made a lot of boxes and looked like a Card. Warm grey, which was
  heavy as a set. A hairline with no fill, where examples floated. Pale amber, which was warm but had no job, as our
  principles ask of a colour.
- **Square corners,** so the line runs straight to both edges.
- **Changed:** [Frame](../src/components/Frame/Frame.guidance.md), [Showcase](../src/recipes/Showcase/Showcase.guidance.md),
  a `frame-height` token scale and `size.xs`. The home page's library and "Small things, done properly" use Showcase.
  The second lost its amber and pale blue, and its switch is now normal size.
- **Where it differs from the guides:** the Modern Web Guidance can line up the parts of neighbouring items when one example is
  taller. Frames have a smallest height instead, so nothing needs it yet. 02UI has no page like this.
- **Figma:** drawn (2026-12-26): Frame, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=141-145, and Showcase, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=141-255, with a `Showcase item` part. Their
  variables are there too.

## Grid, for equal columns (2026-12-26)

- **Status:** Stands.
- **Question:** How general should Parley's multi-column layouts be, and should they use media queries?
- **Outcome:** New layout piece, Grid, beside Stack. It lays out any content in equal columns, as many as fit. John chose to
  build it first. A layout with two unequal columns, and a section recipe that uses both, can come after.
- **Why general:** the same grid had been written eight times across the website, playground and Storybook, with
  seven different smallest widths. What goes in it differs each time, so Grid doesn't care.
- **Why a smallest width, not a number of columns:** Grid can then work from the space it's in, so it needs no media or
  container queries and works in a sidebar or Dialog too. There are three sizes, 12, 16 and 24rem.
- **Why only three gaps:** the first version took any step of the space scale, and a separate one for rows: 432 combinations
  with the widths. John worried that grids would end up inconsistent. Now there are nine. The gaps are called small, medium
  and large, like the widths, so their sizes can change in one place. Anything more particular belongs in a recipe.
- **When to use which query:** none if the layout can work without, a container query when it changes with the space it's in,
  and a media query only for the screen or device itself.
- **What we took from the Guardian:** their [design guide](https://design.theguardian.com/#cards-containers) sizes cards by
  importance, in containers that adapt to how many stories they hold. Parley has nothing yet where some items matter
  more than others, so that waits for a recipe. Their fixed columns and page widths, from 2018, were left out.
- **Changed:** [Grid](../src/components/Grid/Grid.guidance.md), and two sets of tokens, `column-size` and `column-gap`. The home page's four grids
  use it, and their own CSS is deleted. The library now fits four across on a laptop, where it had three.
- **Where it differs from the guides:** the Modern Web Guidance can also line up the parts inside neighbouring items, such as
  their titles. Nothing needs that yet, so Grid only makes the items the same height. 02UI has no page on grids.
- **Figma:** no component, like Stack. The `column-size` and `column-gap` variables were added on 2026-12-26.

## MainNav, a menu that fills the screen (2026-12-25)

- **Status:** Stands.
- **Question:** On a phone, what should a site's main menu look like, and what should open it?
- **Outcome:** New component, MainNav, used by Header. John chose it from three working menus: a short list under the header,
  one that fills the screen, and a panel from the side.
- **Why this one:** it feels most like Parley. A few main links get real presence, and there's room for some character.
  The short list felt like a dropdown, and also broke the recipe rule: its look belonged to no component. The side
  panel suits apps with long navigation, so it's kept in mind for the drawer.
- **The button is an icon alone,** with no visible "Menu". Nielsen Norman Group advises a label. John's view is that this
  icon at the top of a page is now understood without one, so the guidance allows it only there. Screen readers still hear "Menu".
- **It's Carbon's icon,** like the rest of Parley's. It has four lines, where most have three.
- **No outline on the button.** With one, it looked too big in the header. It's a tertiary Button, as other icon buttons are, and
  its icon lines up with the page's edge.
- **Long lists:** its large links suit two to seven places. It scrolls beyond that. What to do about longer lists
  waits until something needs it.
- **The jump, fixed.** As the menu closed, it lost its place and covered the header for a moment. Its place no longer
  depends on being open, and a keyboard test checks every frame. The closing animation plays only in browsers that can
  keep a closing menu above the page, which leaves out Safari and Firefox. There it closes at once.
- **Why the name:** Parley already has Menu, for lists of actions.
- **Changed:** MainNav, a `menu` icon role, `menuArt` on Header, and a parrot in the website's menu that blinks once. Tabbing past the last
  link now closes the menu.
- **Where it differs from the guides:** the Modern Web Guidance suggests loading extra code for browsers without
  popovers. Every current browser has them, so it's left out. 02UI has no page on site navigation.
- **Figma:** drawn (2026-12-26), https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=141-546, with its open menu as a `Main nav menu` part, an `Icon/menu`, and
  its variables.

## Recipes, starting with Header and Footer (2026-12-25)

- **Status:** Stands.
- **Question:** What is a recipe, how does it differ from a component, and do a header and footer work as the first two?
- **Outcome:** New. John chose to start with the header and footer, and to settle what a recipe is while building them.
- **What a recipe is:** an approved arrangement of Parley's components for part of a page, with rules for its content. It
  has a component's parts, but no tokens of its own. See [recipes](recipes.md).
- **Why no tokens:** it stops a recipe quietly becoming a second set of components. It worked at once: Header needed links
  without an underline, which the website and the Dashboard example had each made up. Link has that now.
- **Why these two:** a header was hand-made on the website and in the Dashboard example, and a footer on the website and in
  the Article example. All four now use the recipes, and their own versions are deleted.
- **Changed:** Header, Footer, `variant="nav"` on Link, a `size.page` token (90rem) and a `pl.recipes` layer. `npm run parity`
  checks recipes. `parley.md` and the MCP server list them before components.
- **Looks different:** the Dashboard example's current page is now underlined in petrol, not filled in pale blue. Its side
  panel still has the fill.
- **Where it differs from the guides:** the Modern Web Guidance measures the links with JavaScript to decide when they
  become a menu. Header asks for a width (`collapseBelow`), so it works before any JavaScript loads. The cost is
  that someone has to choose it, so links that still don't fit wrap rather than being cut off. 02UI has no page on headers or footers.
- **Figma:** drawn (2026-12-26): Header, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=142-250, and Footer, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=142-393. Link has `variant=nav`, and
  the Link and size variables are there.

## The website leads with components, not the parrot (2026-12-24)

- **Status:** Stands.
- **Question:** What should the top of the [website's](https://github.com/uxsw/parley-web/blob/main/docs/site-brief.md) home page look like, and how much of it should
  the parrot carry?
- **Outcome:** Direction D, "the wall of components", chosen by John from four working sketches. The parrot is a
  supporting motif, and never the idea the system is built around.
- **Why:** A new visitor should see at once that this is a design system. The parrot-led sketches were striking,
  but took a moment to work out, and a metaphor stretched over everything would become tiresome as Parley grows.
  Carbon, Material, Cedar and Garden, the sites John pointed to, say what they are first.
- **What D is:** "Parley design system" beside a wall of large, drawn components that take turns to move. Below it are
  real components to try, a search, a colour followed from token to Figma to button, and how to start.
- **What stays from the parrot:** the blink, the beak, and feathers as colour swatches. The bird appears in
  small moments, such as an eye that follows the pointer.
- **Dropped:** A, a giant split-screen parrot, and C, a labelled diagram of one, for the reasons above. B, a sentence
  finished with two Selects that the page replied to, was the plainest, and also didn't look like a design system.
- **Changed:** the home page is live at `/next/`, built from `www/src/pages/index.astro` and `www/src/home/`. GSAP was added for the site's animation. It's free to use, under its own
  licence rather than an open source one, and Parley's components don't use it.
- **Still to sort out**, from going through the page as a first-time visitor: component links leave for Storybook with no
  way back, "How it's made" links open plain files on GitHub, and searching "How do I start using Parley?" finds
  nothing useful.
- **Figma:** nothing to change.

## Expression can enter components (2026-12-24)

- **Status:** Changed by "Three token layers, and no themes": tokens do the tuning, not a theme.
- **Question:** Should principle 3, "Foundations travel, flourishes don't", change so components can be more
  expressive?
- **Outcome:** Replace. Decided by John while planning the [website](https://github.com/uxsw/parley-web/blob/main/docs/site-brief.md), not through a proposal
  folder. It is now "Foundations travel, expression is tuned by the theme".
- **Why:** The long-term aim is highly crafted, expressive pages built entirely from Parley. The old principle
  kept personality in the default theme and in one-off pages, so ideas from those pages had no way in.
- **The limit:** what makes a component expressive is held in tokens, so another theme can turn it down, as the
  beak already allows. Ideas still go through a proposal, and some should stay one-offs.
- **Changed:** principle 3 in [design foundations](design-foundations.md). No component changed.
- **Figma:** nothing to change.

## Token files follow the DTCG 2025.10 format (2026-12-24)

- **Status:** Stands.
- **Question:** Should Parley's token files move to the stable Design Tokens Community Group format?
- **Outcome:** Replace. John chose to do it now, while there is less to convert.
- **Why:** It is the shared format that design tools and token tools are settling on. Parley already used its
  structure, with values in an older style. Nothing Parley builds changed: the CSS, Sass and Figma file are
  identical.
- **Changed:** every raw value in `tokens/`, `scripts/token-format.js`, which checks and reads the format, and the
  build and Figma scripts that use it. See File format in [token architecture](token-architecture.md).
- **What it costs:** a colour is longer to write by hand, because the format needs its components as well as its hex.
- **Where it differs:** the format has no `em`, so letter spacing and `icon-size.text` are numbers with the unit in
  `$extensions`.
- **Not done:** the format's resolver files, which describe themes and modes. Parley keeps its own folders for
  now. Tokens Studio's paid multi-file sync hasn't been tried with the new values.
- **Figma:** nothing to change.

## Menu (2026-12-23)

- **Status:** Stands.
- **Question:** How should people reach several actions on one thing without a row of buttons?
- **Outcome:** New component. Scope and look agreed by John before it was built.
- **Why:** Select's guidance already turned menus of actions away, and nothing else did the job. No product needs
  it yet. The Dashboard example uses it for the account button, which did nothing before.
- **Changed:**
  - [Menu](../src/components/Menu/Menu.guidance.md): opens from any Button, with groups, icons, links and
    two sizes. React only. It looks like Select's list: 8px corners and no beak, because the button that opens it
    already has one.
  - Red is now allowed for an item that destroys something, in a group of its own at the end. Button's
    guidance still keeps red for the confirming step: a menu is open only for a moment, so a page doesn't fill up
    with red.
  - Button keeps its hover fill while it has a menu open.
  - Tokens: `color.field.text-danger` and `color.field.text-disabled` on every surface, and `menu.*`. A `more`
    icon role.
  - Radix's behaviour is changed in three places. Tab closes the menu and moves on, where Radix ignores it. On a touchscreen it
    waits for the tap, so a scroll that starts on the button doesn't open it. It closes with no animation, so
    focus is back on the button before an item's action runs, and a dialog it opens can return focus there.
- **Not shared with Select yet:** the Combobox entry below said to move Select's list styles somewhere shared once a Menu
  needed them. Menu has its own for now, pointing at the same tokens, so Select and Combobox weren't reworked.
- **Where it differs from the guides:**
  - The ARIA Authoring Practices Guide lets the arrow keys reach disabled items. Ours skip them, as Radix and
    [02UI](https://02ui.com/components/menu/) do. The guidance says to leave them out instead.
  - 02UI cuts long labels short. Ours wrap, so nothing is hidden.
  - Modern Web Guidance builds menus on `focusgroup`, which Firefox and Safari don't have.
- **Figma:** drawn (2026-12-23) as Menu, with a `Menu item` part, the new variables and an `Icon/more`,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=138-634. Button has no
  separate open state: use `state=hover` above an open menu. The variable picker offers the new danger, disabled
  and focus colours in the right places: `scripts/figma-sync.js` would have offered them as fills.

## Search stays part of TextInput (2026-12-23)

- **Status:** Stands.
- **Question:** Does Parley need a Search component?
- **Outcome:** Reject. John chose to improve TextInput instead.
- **Why:** `<TextInput type="search">` already has the icon, the clear button and Escape to clear. A
  component would only have wrapped it in a landmark, a form and a message about results, and no product
  needs that yet. Guidance and an example cover it for now.
- **Changed:**
  - [TextInput](../src/components/TextInput/TextInput.guidance.md): a Searching section, drawn from
    [02UI's search guide](https://02ui.com/components/search/), Google's Modern Web Guidance and the ARIA
    Authoring Practices Guide, and a "Filtering a list" story.
  - Fixed: the clear and show password buttons were 24px and 28px to tap at the small sizes. On
    touchscreens they are now 36px at every size, from the new `text-input.action.target-touch`, as on
    Checkbox and Dialog. Nothing drawn moves, and the text stops short of the larger area.
  - On a phone, the keyboard's Enter key says "Search" in a search field.
- **Where it differs from the guides:**
  - 02UI links the field to its results with `aria-controls`. We rely on the announced message, because
    screen reader support for the link is patchy.
- **Come back to it when** two products have built the same search form by hand.
- **Figma:** the new variable, and the description and annotation (2026-12-23). The drawing didn't change,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=29-370.

## Button loading state (2026-12-23)

- **Status:** Stands.
- **Question:** Should Button show that its action is in progress, and if so, how?
- **Outcome:** Variant. A `loading` state, with a spinner beside the label. Chosen by John over the
  half-closed eye, and over a spinner in place of the label.
- **Why:** Teams either disabled the button, which drops keyboard focus and looks like a fault, or showed
  nothing, and people pressed again. A spinner is understood at a glance at 16px. The label stays, so
  people can still read what they started.
- **Changed:**
  - [Button](../src/components/Button/Button.guidance.md): new `loading` and `loadingLabel`, and
    `pl-button--loading` in plain HTML. It keeps focus and its colours, closes its beak and ignores presses.
  - Tokens: `duration.wait` (800ms) and `button.spinner.*`. The spinner is the one exception to "nothing
    loops" in the design foundations.
  - Fixed from the proposal: it had no danger variant, a secondary button lost its outline on hover, and
    screen readers weren't told anything. The spinner is drawn in CSS, not as an SVG in the component.
  - Disabled tertiary buttons now have the grey fill, like the others. Without it, only the text colour
    showed they were disabled. Four contrast checks were added for buttons on a card.
- **Known trade-off:** a button with no start icon gets about 25px wider as it starts.
- **Where it differs from the guides:**
  - Modern Web Guidance slows a spinner down for reduced motion. Ours fades and doesn't turn, because
    nothing in Parley travels with reduced motion.
  - 02UI adds `aria-busy`. We don't: it can tell screen readers to hold back changes. We announce the
    start in a live region instead.
  - 02UI mentions waiting about 300ms before showing a spinner. That is left to the page.
- **Figma:** drawn (2026-12-23) as `state=loading` on Button and Button (icon only), with the two spinner
  variables, the disabled tertiary fill and the descriptions,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=8-452.

## Field and Fieldset, reviewed and kept separate (2026-12-23)

- **Status:** Stands.
- **Question:** Do we need both, when Nord has deprecated its Fieldset, and do they hold up against current
  guidance?
- **Outcome:** Keep both. Reviewed at John's request against Google's Modern Web Guidance.
- **Why:** A label names one control and a legend names a group, so they are different HTML. shadcn/ui, Base
  UI, Chakra UI and Headless UI have both. Nord replaced its Fieldset with a Field Set made of separate
  parts, rather than dropping the idea. Ours stay ready-made, because separate parts make it easier to
  leave out a legend or not connect an error.
- **Changed:**
  - Fixed: a long email or web address in a label, hint or error ran off a narrow screen. Firefox and Safari
    could announce an empty required control inside Field or Combobox as invalid from the start: Field now
    always passes `aria-invalid`. An `aria-describedby` of your own on Fieldset replaced its hint and error,
    and is now added to them.
  - [Field](../src/components/Field/Field.guidance.md) and
    [Fieldset](../src/components/Fieldset/Fieldset.guidance.md) guidance: when to check answers, and whether
    an error goes on the group or on one control. The Fieldset HTML example announces its error.
- **Where it differs from the guide:**
  - Modern Web Guidance suggests one live region for the whole page. Ours is in each field and always on the
    page, so it works without a script shared across the page.
- **Figma:** no change needed: nothing visual changed.

## Dialog refresh, with a beak and softer corners (2026-12-23)

- **Status:** Stands.
- **Question:** Does Dialog hold up against current guidance, and does it match the refreshed components?
- **Outcome:** Replace. Changed directly, without a proposal, at John's request from
  [02UI's modal guide](https://02ui.com/components/modal/), Google's Modern Web Guidance and our own
  refreshed components.
- **Why:** The base was sound: a native `<dialog>` that keeps focus inside, closes on Escape and returns
  focus. What was left were five faults, 2px corners beside 8px fields, and nothing for a dialog that is
  saving. It keeps its beak, because a dialog is speaking.
- **Changed:**
  - [Dialog](../src/components/Dialog/Dialog.guidance.md): new `role="alertdialog"` for decisions that are
    hard to undo, `busy` while saving, and `ref`. `size="lg"` fills the screen on phones.
  - Fixed: Select and Combobox lists opened behind the dialog and couldn't be used. The fix is in those two
    components. Dragging to select text could close the dialog. Long content scrolled the title and buttons
    away. The page behind shifted sideways as a dialog opened. The dialog could close while the page still
    had `open` set, and then not reopen.
  - Tokens: `dialog.radius` is 8px, from 2px. New `dialog.close-target-touch`, 36px on touchscreens, as on
    Checkbox, `dialog.divider` and `dialog.focus-width`.
  - Buttons sit at the end of the footer, with the way out first and the main action last: Cancel, then
    Save; Keep draft, then Delete draft. John asked for this after trying it, and 02UI does the same. The
    footer lays them out, from the new `dialog.footer-gap`, so they no longer need a Stack.
  - Breaking: `onClose` is no longer called when the page itself closes the dialog, and the dialog stays open
    until `open` is false. In plain HTML, the header, body and footer have their own side padding.
- **Where it differs from the guides:**
  - 02UI's alert dialog often ignores Escape. Ours closes, because closing is the safe choice.
  - 02UI adds `inert` to the page and returns focus with code. The browser already does both.
  - Modern Web Guidance closes on a backdrop click with `closedby="any"`, which Safari doesn't have. In React
    we check the click ourselves, so every browser is the same. Plain HTML uses `closedby`.
  - We follow Modern Web Guidance in not locking the page's scroll. In Safari the page behind can still
    scroll when the dialog itself doesn't.
- **Figma:** updated (2026-12-23): the corners, the four new variables, the button order and the description,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-334.

## Link refresh (2026-12-22)

- **Status:** Changed by "Recipes, starting with Header and Footer": a link in a row of navigation has no underline.
- **Question:** Does Link hold up against current guidance, now that links are near-black?
- **Outcome:** Replace. Changed directly, without a proposal, at John's request from
  [02UI's link guide](https://02ui.com/components/link/) and Google's Modern Web Guidance.
- **Why:** The basics were sound: a real link, always underlined, with new tabs announced. What was left
  were three faults, no style for the current page, and thin guidance.
- **Changed:**
  - [Link](../src/components/Link/Link.guidance.md): a link with `aria-current` is semibold, from the new
    `link.current-font-weight` token. New `ref` prop.
  - Fixed: the new-tab icon could wrap onto a line of its own. A long web address ran off a narrow screen
    (fixed for every `<a>`). A `rel` of your own replaced `noopener noreferrer`, and is now added to it.
  - `external` always opens a new tab, even if `target` is set too, because it says that it does.
  - The "On every surface" story shows links in a sentence again.
- **Where it differs from the guide:**
  - 02UI lets links in menus and footers drop the underline. Ours keep it: they are near-black, so without
    it they would look like plain text.
  - 02UI suggests a visited colour for long lists of results, and a small shift on press. Neither is built:
    no product needs the first yet, and the hover change is enough.
- **Figma:** updated (2026-12-22): the new variable and a `current` state,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-132.

## Switch refresh, keeping the blink (2026-12-22)

- **Status:** Stands.
- **Question:** Does Switch still match the refreshed Checkbox and RadioGroup, and does it hold up against
  current accessibility guidance?
- **Outcome:** Replace. Changed directly, without a proposal, at John's request from
  [02UI's switch guide](https://02ui.com/components/switch/), Google's Modern Web Guidance, Checkbox and
  RadioGroup.
- **Why:** Its colours and spacing already matched. What was left were the faults its siblings had, two of
  its own, and nothing for a change that fails to save. John asked to keep the blink, as part of Parley's
  character, so its look and timing are unchanged.
- **Changed:**
  - [Switch](../src/components/Switch/Switch.guidance.md): new `error` and `ref` props. The error is for a
    change that couldn't be saved. It doesn't mark the switch invalid or turn it red, unlike Checkbox,
    because the switch is back at a value that works.
  - Fixed: in high contrast mode the thumb disappeared when the switch was on or disabled, and the focus
    ring was replaced by a thin outline. On right-to-left pages the thumb slid out of the track. A link in a label
    split the text into columns. The gap before the label couldn't be clicked.
  - Tokens: new `switch.target-touch`, 36px on touchscreens, `switch.track-off-hover`, and `switch.error-fg`,
    `error-font-size` and `error-gap`, all as on Checkbox.
  - Breaking: `readOnly` is gone from the React props, because browsers ignore it on a checkbox.
- **Where it differs from the guides:**
  - 02UI puts the label before the switch. Ours comes after it, to line up with Checkbox and RadioGroup. A
    settings row is on the [roadmap](roadmap.md).
  - 02UI builds it on a button, so Enter works too. Ours is a checkbox: it works without JavaScript and is
    sent with a form.
  - Modern Web Guidance suggests the new HTML `switch` attribute. Only Safari has it, and `role="switch"`
    is announced the same way, so it adds nothing yet.
  - 02UI has a saving state with a spinner. Ours waits for the Button loading proposal.
- **Figma:** updated (2026-12-22): the five new variables, a hover variant, and `error` and `error text`
  properties, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-507.

## RadioGroup refresh, keeping the blink (2026-12-22)

- **Status:** Stands.
- **Question:** Does RadioGroup still match the refreshed Checkbox, and does it hold up against current
  accessibility guidance?
- **Outcome:** Replace. Changed directly, without a proposal, at John's request from
  [02UI's radio group guide](https://02ui.com/components/radio-group/), Google's Modern Web Guidance and
  Checkbox.
- **Why:** Its size, colours and spacing already matched Checkbox. What was left were the faults Checkbox
  had, and gaps in what a form needs. John asked to keep the blink, as part of Parley's character, so its
  look and timing are unchanged.
- **Changed:**
  - [RadioGroup](../src/components/RadioGroup/RadioGroup.guidance.md): new `ref` and `required` props.
  - Fixed: a link in a label split the text into columns. A disabled radio's pupil, and the slit when an
    empty radio is pressed, disappeared in high contrast mode. The space around the circle couldn't be
    clicked.
  - Tokens: new `radio-group.target-touch`, 36px on touchscreens, as on Checkbox.
- **Where it differs from the guides:**
  - The guides ask for 44 to 48px targets on touchscreens. Ours is 36px, for the same reason as Checkbox.
  - 02UI shows a 20px circle with a 1.5px border. Ours is 18px and 1px, to match Checkbox.
  - Cards you choose from aren't built. They stay on the [roadmap](roadmap.md).
- **Figma:** the new variable is added (2026-12-22). The drawing already matched:
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-381.

## Checkbox refresh, with its own error (2026-12-22)

- **Status:** Stands.
- **Question:** Does Checkbox still match the components refreshed around it, and does it hold up against
  current accessibility guidance?
- **Outcome:** Replace. Worked out by Claude at John's request from
  [02UI's checkbox guide](https://02ui.com/components/checkbox/), Google's Modern Web Guidance and our own
  refreshed components. John reviewed the shape and removed the beak; the rest is open to change.
- **Why:** The beak was too small to read clearly on an 18px box, and awkward beside the tick. A larger
  version of the same idea, with the selected tab's square tip, had the same problem. The box now has four
  4px corners, softer than before, like Button's. The rest was faults and gaps. This amends "The beak marks
  whose turn it is to speak" below.
- **Changed:**
  - [Checkbox](../src/components/Checkbox/Checkbox.guidance.md): new `error` and `ref` props, and `ref` on
    CheckboxGroup.
  - Fixed: a link in a label split the text into columns. A disabled tick disappeared in high contrast mode.
    The space around the box couldn't be clicked. A "select all" box could
    lose its dash when clicked. Firefox and Safari announced a required checkbox as invalid from the start.
  - Fieldset: errors that appear later are announced politely, as on Field. This covers RadioGroup too.
  - Tokens: `checkbox.beak` is gone.
  - Breaking: `readOnly` is gone from the React props, because browsers ignore it on a checkbox.
- **Where it differs from the guides:**
  - Modern Web Guidance asks for a 44px target. Ours is 24px with a mouse, the WCAG 2.2 AA minimum, and 36px
    on touchscreens, which fills the space between options. 44px would need options further apart.
  - A group's error stays under the options, not under the legend, as on every other Parley field.
  - A disabled checkbox has its own colours, not lower opacity, so its contrast is known.
- **Figma:** updated (2026-12-22): Checkbox,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=33-262, with `error` and `error text`
  properties on its invalid variants.

## Tabs refresh, with counts and a row that scrolls (2026-12-20)

- **Status:** Stands.
- **Question:** How should tabs look beside the new Button and fields, and what should happen when they
  don't fit, hold a form or take time to load?
- **Outcome:** Replace. Worked out by Claude at John's request from
  [02UI's tabs guide](https://02ui.com/components/tabs/), Google's Modern Web Guidance and Radix Tabs.
  Awaiting John's design review, so all of it is open to change.
- **Why:** The petrol block and beak stay: the selected tab is the panel that is speaking. It now has
  Button's shape (4px, a 20px beak and square below it) and is 44px tall, like the fields.
- **Changed:**
  - [Tabs](../src/components/Tabs/Tabs.guidance.md): a `count` and `disabled` on each tab, and new
    `activationMode` and `keepMounted` props. Tabs that don't fit fade at the edge instead of showing a
    scrollbar, and the chosen one scrolls into view.
  - Tokens: `tabs.tab-padding-block` is gone, replaced by `tabs.tab-height`.
- **Where it differs from the guide, mostly to match Radix:**
  - Arrow keys show each panel as you reach it, and go round from the last tab to the first. The guide
    leaves this open. `activationMode="manual"` gives the other behaviour, under Radix's own name.
  - Tab moves to the panel itself, then to what's in it. The guide goes straight to the first control, which
    leaves a panel of plain text out of reach.
  - No segmented or underline styles. The block is Parley's one look for tabs. A segmented control chooses a
    view or a value, which Radix also treats as a separate component.
  - Labels are never cut short. The guide says both to do it and not to.
  - Tabs don't update the address by themselves, because that belongs to a project's router. The guidance
    shows how.
- **Browsers:** the fade needs scroll-driven animations (Chrome, Edge, Safari 26, Firefox 159). Others keep
  the scrollbar.
- **Figma:** updated (2026-12-20): Tabs,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-256. `Tab` has `count` and
  `count value` properties and a `disabled` state.

## Textarea refresh, growing with the answer (2026-12-20)

- **Status:** Stands.
- **Question:** How should a longer answer look beside the new TextInput, how tall should it be, and what
  happens at a length limit?
- **Outcome:** Replace. Worked out by Claude at John's request from
  [02UI's textarea guide](https://02ui.com/components/textarea/), Google's Modern Web Guidance and our own
  TextInput. Awaiting John's design review, so all of it is open to change.
- **Why:** It is the same kind of field as a TextInput, so it has the same corners, outline, beak and
  read-only style. Growing shows people everything they've written without dragging a corner, which the
  keyboard can't do.
- **Changed:**
  - [Textarea](../src/components/Textarea/Textarea.guidance.md): grows from `rows` up to about 17 lines,
    then scrolls. New `fixed`, `characterLimit` and `ref` props, and a read-only style. Text is 16px on
    touchscreens. A disabled field loses its outline. An empty required field is no longer announced as
    invalid from the start in Firefox and Safari.
  - Breaking: `maxLength` is gone from the React props, because browsers silently cut off what is pasted
    past it. Use `characterLimit`.
- **How it grows:** with CSS alone (`field-sizing: content`), which Chrome, Edge, Safari 26.2 and Firefox
  152 have. Older browsers keep the height from `rows` and the drag handle.
- **Where it differs from the guide:**
  - The limit is always shown ("Up to 500 characters"), and becomes a count in the last fifth. The guide
    shows nothing until then. This way nobody is surprised by a limit, and nothing below the field moves.
  - The hint stays above the field, text is 14px with a mouse, and read-only keeps a hairline, as on
    TextInput.
- **Figma:** updated (2026-12-20): Textarea,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=31-194, with a `characterLimit`
  property and a `readOnly` state. It grows with its text there too.

## TextInput refresh, with search, password and read-only (2026-12-20)

- **Status:** Stands.
- **Question:** How should a text input look beside the new Select, and what should it do by itself?
- **Outcome:** Replace. Worked out by Claude at John's request from
  [02UI's text field guide](https://02ui.com/components/text-field/), Google's Modern Web Guidance and
  our own Select and Combobox. Awaiting John's design review, so all of it is open to change.
- **Why:** A TextInput beside a Select was shorter, with sharper corners. It now has the same height,
  corners and text size, but keeps its white fill and outline, so you can still tell typing from
  choosing. The beak stays, only while focused: it is to typing what the eye is to choosing.
- **Changed:**
  - [TextInput](../src/components/TextInput/TextInput.guidance.md): new `icon` and `ref` props, a
    read-only style, a clear button for `type="search"` and a show button for `type="password"`. Text is
    16px on touchscreens. A disabled field loses its outline, as Select does. An empty required field is
    no longer announced as invalid from the start in Firefox and Safari.
  - Breaking: the default size is `lg`, not `md`, so `pl-text-input--lg` is gone and `pl-text-input--md`
    is new. In React, the input now sits in a `pl-text-input__wrap`.
  - Field: errors that appear later are announced politely, for every form component.
  - Icon roles `reveal` and `conceal` are new.
- **Where it differs from the guides:**
  - The hint stays above the field, not below it. There it isn't covered by a phone's keyboard or the
    browser's autofill list, and the space below is left for the error.
  - Text is 14px with a mouse, as in the rest of Parley. The guides ask for 16px, for touchscreens.
  - Read-only keeps a hairline, so it isn't mistaken for a disabled field or plain text.
  - The browser's own autofill tint stays, because people know what it means.
- **Figma:** updated (2026-12-20): Text input,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=29-370, with `icon` and `action`
  properties and a `readOnly` state. `Text input action`, `Icon/reveal` and `Icon/conceal` are new.
  Fieldset's fields are large too.

## Card without a beak, with a picture and its own actions (2026-12-20)

- **Status:** Stands.
- **Question:** What should a card look like in a grid, and what should a linked card be able to hold?
- **Outcome:** Replace. Decided by John: no beak, 8px on all four corners, and closer to
  [02UI's card guide](https://02ui.com/components/card/). The details were worked out from that guide and
  Google's Modern Web Guidance, and are open to change.
- **Why:** A beak and an arrow panel on every card were the first things you saw in a grid. A linked card
  also couldn't hold a button, though a Save button on a linked card is common.
- **Changed:**
  - [Card](../src/components/Card/Card.guidance.md): new `media` prop. A linked card can have a `footer`
    with its own controls. A small arrow beside the title replaces the panel. The footer is no longer a
    band, titles are 16px, not 18px, and body text is quieter. This amends "The beak marks whose turn it
    is to speak" below.
  - Breaking: `as` defaults to `article`, not `div`. In plain HTML, `pl-card--linked` is gone and the arrow
    sits in the title.
  - Tokens: `aspect-ratio.wide` is new. Card's `beak`, `go-width`, `go-closed`, `go-bg` and `footer-bg` are
    gone. Nothing uses `color.action.secondary.background-active` now.
- **Where it differs from the guide:**
  - The guide asks for 3:1 contrast on a card's outline. Parley keeps its hairline, which is paler.
    WCAG 1.4.11 covers what you need to see to recognise a control, and a linked card has its title and
    arrow for that. An outline that dark also competes with the buttons and fields inside. To change it,
    point `card.border` at `color.border.strong`.
  - Outline only, with no shadow: in Parley, shadows are for things that float.
  - Long titles and text aren't cut short, because people couldn't read the rest.
- **Not Radix:** its primitives have no card, and the card in Radix Themes is only styling. A card needs no
  JavaScript.
- **Figma:** updated (2026-12-20): Card,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-224, with `media` and `detail`
  properties.

## A lighter Alert, with an action and a dismiss button (2026-12-20)

- **Status:** Stands.
- **Question:** How should an alert look beside the new Select, and what should a banner be able to do?
- **Outcome:** Replace. Decided by John: 8px on all four corners, no solid icon block, and the icon in the
  dark status colour on the tint. The rest was worked out from
  [02UI's banner guide](https://02ui.com/components/banner/), and is open to change.
- **Why:** The solid block, outline and beak made alerts louder than anything around them. Like Select, an
  alert is now a fill with no outline. 4px corners were tried first, and looked sharper than that on a
  wide, pale shape. The guide treats an action and a dismiss button as parts of a
  banner, and Parley had neither. Alert keeps its name: searching for "banner" finds it.
- **Changed:**
  - [Alert](../src/components/Alert/Alert.guidance.md): new `action`, `onDismiss` and `dismissLabel` props.
    This amends "The beak marks whose turn it is to speak" and the Alert part of "Ember acts, petrol is
    chosen" below.
  - It sets `data-surface="default"` on itself, because its tint is light on every surface. A button or
    focus ring inside it was drawn for a dark background on inverse and brand sections.
  - Breaking for plain HTML: the message now sits in `pl-alert__body`.
  - Tokens: `color.feedback.*.background-hover` is new. Alert's `beak`, `icon-padding` and `*.solid` are
    gone, and its `padding` is split in two. Nothing uses `color.feedback.*.solid` and `on-solid` now.
- **Figma:** updated (2026-12-20): Alert,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-178, with `action` and `onDismiss`
  properties. `Alert dismiss` is new.

## Select refresh (2026-12-20)

- **Status:** Changed by "Select on dark and brand surfaces": its fill is different on those two surfaces.
- **Question:** What should make a select recognisable as a select, rather than a text input or a button?
- **Outcome:** Replace. Decided by John, from three working directions.
- **Why:** The old Select was a text input with a chevron. The new one is filled, with no outline, and its
  arrow sits in a round eye, from the Parley mark, which blinks as the list opens and closes. The two
  directions not taken: a stone fill with a bare arrow (stone is also the colour of a disabled control,
  and its list covered the field), and a petrol tint split in two by a seam. Squeezing the whole eye shut
  looked like a coin turning over, so a lid comes down over it instead.
- **Changed:**
  - [Select](../src/components/Select/Select.guidance.md): 44px by default, 8px corners, no beak. Options
    can have an icon, a second line and groups. The open list has a name for screen readers.
  - Breaking: the default size is `lg`, not `md`, so `pl-select--lg` is gone and `pl-select--md` is new. A
    native select needs `pl-select--native` and a `pl-select__eye`, and gets the styled list in browsers
    that support it.
  - New tokens: `color.field.choice`, `choice-hover`, `text-subtle` and `check` on every surface,
    `duration.blink` and `size.list`. The tick now shows on the brand surface, where it was white on
    white.
- **Figma:** updated (2026-12-20): Select,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=32-442, with an `open` state.
  `Select option` and `Select menu` are redrawn, and `Select group label` is new.

## Combobox (2026-12-20)

- **Status:** Stands.
- **Question:** How should people choose one option from a list that is too long to scan?
- **Outcome:** New component. Decided by John.
- **Why:** Select's guidance sent long lists to a searchable combobox that didn't exist. It is separate from
  Select, not a `searchable` prop, because it is a text field: the keyboard, the on-screen keyboard and
  screen readers all treat it differently.
- **Changed:** [Combobox](../src/components/Combobox/Combobox.guidance.md), and a `search` icon role. It uses
  Select's classes for its field, eye and list. Move those somewhere shared if a third component, such
  as a Menu, needs them. Loading options from a server, and choosing more than one, aren't covered.
- **Figma:** drawn (2026-12-20): Combobox,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=106-789, its
  `Combobox menu`, and `Icon/search`.

## Near-black links, and softer buttons with a tip (2026-12-20)

- **Status:** Changed by "Recipes, starting with Header and Footer" and "Three token layers, and no themes": a link
  in a row of navigation has no underline, and the link tokens have new names.
- **Question:** Should links be petrol, and how should a button's corners look?
- **Outcome:** Links are near-black. Buttons have 4px corners, with a square corner (the tip) below the
  beak. Decided by John directly, by changing the variables in Figma.
- **Why:** Petrol links felt too much like the GOV.UK Design System. They are always underlined, so they
  don't need a colour to be recognised. On buttons, the square tip brings the beak to a point.
  Buttons only for now: other components are considered as we get to them.
- **Changed:**
  - `color.link.on-light` is `neutral.900` and `color.link.on-dark` is `neutral.100`. This amends "Ember
    acts, petrol is chosen" below. The arrow on a linked card follows. The tick in Select stays petrol,
    because it marks what is chosen: it now uses `color.control.checked`.
  - `button.radius.default` is `radius.md`, and `button.radius.tip` is new. Pressed and disabled buttons
    have four 4px corners.
  - The tip was called `button/beak/sharp` in Figma. It moved to `radius` because `beak` holds sizes,
    and it is named for where it is, like the beak.
- **Figma:** updated (2026-12-20): the variables above, and the corners of every button variant.

## One typeface, Geist, in two weights (2026-12-20)

- **Status:** Changed by "Geist Mono for code and data": code and data are in Geist Mono.
- **Question:** Which typefaces and weights should Parley use?
- **Outcome:** Geist for everything, semibold for headings and titles and regular everywhere else.
  Decided by John directly, after trying it in Figma. It replaces "A typeface for headings" below.
- **Why:** John prefers a single sans-serif, and two weights keep it simple. More may be added in
  time. IBM Plex Mono stays for code and data. The name Parley is set in Pacifico as a small drawn
  wordmark, so the font isn't loaded for one word.
- **Changed:** the `font-family.sans` and `font-family.heading` primitives (heading now points at sans);
  the weights of buttons, tabs, field labels and fieldset legends, from semibold to regular; strong
  text and table headings, from the browser's bold to semibold; and `brand/parley-wordmark.svg`.
  Sizes, line heights and letter-spacing are unchanged.
- **Figma:** updated (2026-12-20): the two font variables and the four weights, which every component
  page follows. The wordmark was exported from John's "Visual direction" page.

## One Parley, shared by John's projects (2026-12-19)

- **Status:** Stands. Not built yet, so taking a copy is still the only way to use Parley.
- **Question:** Should each project take its own copy of Parley, or should projects share one?
- **Outcome:** Share one. Decided by John directly rather than through a proposal folder. It replaces
  decision 5 in the outline.
- **Why:** John is Parley's main user and expects to have several projects. Sharing one Parley means a fix
  or a new component reaches all of them. Anyone else can fork the repo and do their own thing with
  it, but that isn't supported.
- **Changed:** nothing yet. The README, rebranding guide, outline and `parley.md` still describe copies,
  because copying is the only way that works today. Update them when projects can install Parley (job 4
  on the [roadmap](roadmap.md)).
- **Figma:** nothing

## Parley's knowledge is called Polly (2026-12-19)

- **Status:** Stands. The name isn't used in the tools yet.
- **Question:** What should we call the knowledge AI tools look up in Parley?
- **Outcome:** Polly. Decided by John directly rather than through a proposal folder.
- **Why:** The knowledge built up over time will outlast MCP, the technology that serves it today, so it
  needs an identity of its own. Brad Frost's Eddie Brain gave us the idea. Polly fits the parrot and is
  someone you can ask. Amazon has a speech service with the same name, but Polly is only used within
  Parley projects, so they're unlikely to be confused. Parley Brain, Perch, Echo and Squawk were also
  considered.
- **Changed:** nothing yet. Using the name is job 6 on the [roadmap](roadmap.md).
- **Figma:** nothing

## An MCP server of our own (2026-12-14)

- **Status:** Changed by "AI tools can look up decisions": it can look up this log too.
- **Question:** How should AI tools look things up in Parley: company-docs-mcp, Mintlify or our own server?
- **Outcome:** Our own, published on Vercel with Storybook. Decided by John directly rather than
  through a proposal folder.
- **Why:** The content is already structured in this repo, so exact lookups beat searching for similar
  text. company-docs-mcp needs Cloudflare, Supabase and a separate publishing step, and Mintlify would
  be a second docs site. Each copy of Parley also gets its own server without extra accounts. Revisit
  searching by meaning if keyword search starts missing things.
- **Changed:** `mcp/`, `api/mcp.js`, `vercel.json` and `docs/mcp.md`.
- **Figma:** nothing

## A typeface for headings (2026-12-12)

- **Status:** Replaced by "One typeface, Geist, in two weights".
- **Question:** Should headings have their own typeface, to give Parley more character?
- **Outcome:** Yes: Bricolage Grotesque, for headings and for card and dialog titles. Decided by John
  directly rather than through a proposal folder.
- **Why:** It is less space-efficient than IBM Plex Sans, which matters in dense UI but not in
  headings. Everything else stays in Plex, including alert titles, labels, controls and figures.
- **Changed:** the `font-family.heading` primitive, used by h1–h6, and `title-font-family` tokens on
  Card, Dialog and Alert (Alert's points at `sans`, so its title looks the same whether or not it is
  a heading element). The Parley name beside the mark uses it too. The font is self-hosted from Fontsource, like Plex.
- **Figma:** updated (2026-12-12): the four variables, applied to the Card, Dialog and Alert titles.

## Keeping Figma and code in step (2026-12-12)

- **Status:** Stands.
- **Question:** How should token changes move between Figma and the code, so that people can change
  either and nothing drifts?
- **Outcome:** A saved command, `/figma-sync`, instead of Tokens Studio. (Renamed
  `/parley-figma-sync` on 2026-12-13, so typing `/parley` lists every Parley skill.)
- **Why:** The code stays the source of truth because that is where contrast and the layer rules are
  checked. Tokens Studio is another tool to learn and remember, and its two-way sync is a paid plan.
  Figma's own way for a script to read variables needs its Enterprise plan. Claude's Figma
  connection does both directions on the plan we have. A record of the last sync shows which side
  changed, so neither overwrites the other.
- **Changed:** `scripts/figma-sync.js`, `.claude/skills/figma-sync/`, `figma/synced.default.json`,
  and a "Figma is behind" reminder on commits and pull requests. It never copies new, renamed or
  deleted variables from Figma, and never deletes one there without asking.
- **Figma:** matches the code as of this date (543 variables).

## The beak marks whose turn it is to speak (2026-12-12)

- **Status:** Changed by "Select refresh", "Card without a beak, with a picture and its own actions", "A lighter
  Alert, with an action and a dismiss button", "Checkbox refresh, with its own error" and "Near-black links, and
  softer buttons with a tip": Select, Card, Alert and Checkbox have no beak, and a button has a square tip below its
  beak.
- **Question:** The system is well built but generic. What makes a component recognisably Parley?
- **Outcome:** Replace. Decided in a review of the Overview specimen, not through a proposal folder.
- **Why:** The mark has a seam, one deep curve and an eye, and the name means a conversation. Giving
  the curve a meaning (this one is speaking) lets one shape identify the system and carry
  information: fields are square until it's your turn, and disabled things never speak. It settles
  the open question "Shape as a signal": yes, but never as the only signal.
- **Changed:**
  - New primitives: the `beak.*` scale (8, 12, 16, 20, 32px), `duration.speak` (420ms) and
    `selection-control.pupil`.
  - Button, Alert, Card, Dialog and the Select menu have the beak. Text input, Textarea and Select
    open it on focus; Checkbox opens it when ticked. Disabled buttons are square.
  - Tabs: the selected tab is a solid petrol block that slides between tabs, replacing the
    underline (`tabs.indicator-width` is removed). Sliding needs CSS anchor positioning; without
    it the block simply changes place.
  - Radio: a petrol disc with a pupil that opens. Switch: the thumb is an eye that looks the way
    it is set. Both blink when pressed, and a live alert's icon blinks once after it opens. Closing a
    dialog was considered for a blink too, and held back so the effect stays special.
  - Motion: button hover fill sweeps across, live alerts open from their icon block, a linked
    card's panel opens by 8px, and the focus ring closes in on its target. All of it stops with
    reduced motion.
- **Figma:** every component updated (2026-12-12): top-right corners are bound to the `beak` variables,
  and Tabs, Radio and Switch are redrawn.

## Ember acts, petrol is chosen (2026-12-12)

- **Status:** Changed by "A lighter Alert, with an action and a dismiss button", "Card without a beak, with a
  picture and its own actions", "Near-black links, and softer buttons with a tip" and "Three token layers, and no
  themes": links are near-black, Alert and Card look different, and the tokens have new names. The jobs of the two
  colours stand.
- **Question:** The default theme is orderly but plain. How should it use more colour and get an
  identity?
- **Outcome:** Replace. Decided in a review of the Overview specimen, not through a proposal folder.
- **Why:** Ink actions and one ember mark per screen left almost no colour on the page. The parrot
  mark gave two things to use: its colours and its vertical seam. Ember is the primary action.
  Checked controls, links and focus are petrol instead, because an ember "on" state next to red
  errors looks like a problem, and two colours with one job each read more clearly than one colour
  doing everything. 32px controls looked slim around 14px text, so the default is now 36px.
- **Changed:**
  - `color.emphasis.*` splits into `strong` (ember), `selected`, `focus` and `text-quiet` (petrol),
    with `text` still ink. `color.link.*` is petrol. Field borders are a step lighter.
  - `touch-size` is now 24, 28, 36, 44 and 52px, with a new `xs` step for checkbox, radio and
    switch. Checkbox and radio boxes are 18px.
  - Alert: a solid icon block (`feedback.*.solid`, `on-solid`) beside a stronger tint, with an edge.
    The green and amber palettes are more vivid.
  - Card: white, with a closer title and body and a footer band. Linked cards get an arrow panel
    and the new `go` icon role. On hover the panel deepens by one step
    (`color.action.secondary.background-active`); a full flip to solid petrol or white was too big a
    jump. Ember has a 750 half step for this.
  - Alerts, cards, dialogs and the select menu have 2px corners, like buttons and fields.
  - Fields: the focus ring sits on the border. Disabled fields have a faint edge. Group legends
    are the same size as field labels. Selected text uses petrol. The select menu gets the float
    shadow.
- **Figma:** updated (2026-12-12): Alert, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-178; Card,
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-224; and the `go` icon.

## Button danger variant (2026-12-08)

- **Status:** Changed by "Menu": a menu item that destroys something can be red too.
- **Question:** Should Button have a danger variant for the button that confirms a destructive
  action?
- **Outcome:** Variant.
- **Why:** The specimen critiques found that the confirm in a destructive dialog looked exactly
  like the happy path, an ink primary, so only the words told them apart. A solid red fill is the
  clearest warning. It stays rare because the trigger that opens the dialog is neutral; only the
  confirm is red. Red and ember are different hues with different jobs (danger and errors;
  the signature), so they don't compete. There is no red tertiary.
- **Changed:** `color.action.danger.{background, background-hover, text}` on every surface (red
  700 and 600 with a white label on light surfaces); `button.bg.danger`, `bg.danger-hover`,
  `fg.danger` and `border.danger`; four contrast pairs; `variant="danger"` and
  `pl-button--danger`; Danger and "Confirming a destructive action" stories; a Destructive
  actions section in the guidance; the `button-danger-confirm` prompt test. The Dashboard
  specimen's "Cancel build" uses it. `proposals/button-danger/` is deleted.
- **Figma:** the `danger` variant of Button and Button (icon only),
  https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=8-452

## Field errors below the control (2026-12-08)

- **Status:** Stands.
- **Question:** Should field and group errors keep the pattern of a bold message above the
  control, a 2px red border and a red bar beside groups?
- **Outcome:** Replace. Decided in the default-theme review rather than through a proposal folder,
  after a critique found the old pattern read as the GOV.UK Design System, which the outline
  rules out.
- **Why:** Under the control is where Linear, Stripe and most product tools put it, next to what
  it describes; `aria-describedby` reads it with the control either way. A small, regular-weight
  message with an icon is calmer and sharper. The icon and the message text mean the error is not
  shown by colour alone, so the thicker border and the bar are no longer needed, and nothing
  shifts when an error appears.
- **Changed:** Field and Fieldset render the error after the control with the `status-danger`
  icon; `field` and `fieldset` error tokens (size, weight, gap); the `border-width-error` tokens
  on TextInput, Textarea and Select, and Fieldset's bar tokens and `pl-fieldset--error`, are
  removed. Guidance updated.
- **Figma:** updated (2026-12-12): Field, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=34-527,
  and the error variants of every field and group.

## Icon set (2026-12-07)

- **Status:** Stands.
- **Question:** Should Parley name its icons by role, so each project can choose its icon
  set, with Lucide as the default?
- **Outcome:** New component, with Carbon as the default set instead of Lucide.
- **Why:** Naming icons by role lets a project change its icons the way a theme changes its fonts
  and colours, without touching components. Carbon was chosen over Lucide: its filled icons are
  more compact and sharper at 14px, and they come from the same family as IBM Plex. Lucide stays
  as a second set, to keep proving the contract works with another library.
- **Open questions, as decided:**
  - Optical size: not needed with one set in use. Revisit if a project switches sets.
  - Where the set is chosen: `parley.config.json` (`iconSet`), for the whole project.
  - Loading: React draws each icon inline from `src/generated/icons.json`, so nothing needs
    serving. Plain HTML uses the `dist/icons.svg` sprite.
  - The contract's size: only the 8 roles components use. Product icons come from the set's own
    package (`@carbon/icons-react`).
  - Checkbox and radio marks: left in CSS.
- **Changed:** `icons/` (contract and sets), `scripts/build-icons.js` (run by `npm run tokens`),
  `src/components/Icon/`, icon-size primitives and `tokens/component/icon.json`, a Button
  icon-size token, and Alert, Dialog, Link and Select now draw with `<Icon>`. The native select's
  chevron is an Icon after the `<select>` instead of a CSS mask.
- **Figma:** the Icons page, https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=7-2
