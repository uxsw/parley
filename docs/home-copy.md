# Home page copy

**Approved by John, 1 January 2027.** The words for the home page and the components page. Change them here first, then on the page.
Notes in italics aren't copy.

## Home page

### 1. Opening

> **Parley**
>
> A design system that shows its reasoning. Parley is for data-led software that people work in all day. Tokens, Figma, code and guidance stay in step, and the decisions behind them are written down for people and AI to use.
>
> [Browse the components](https://parley.johncowen.co.uk/components/) [View on GitHub](https://github.com/uxsw/parley)
>
> 52 logged decisions / 28 components / 809 tokens shared with Figma / A live MCP server / 78 out of 100 on Brad Frost's inspection

### 2. Why it exists

> **Making components got quick. Deciding didn't.**
>
> AI can draw a component in Figma, write it in code and test it in a day. Knowing which ones to make, why, and what to leave out still takes judgement.
>
> That judgement tends to stay in someone's head. A colleague can go and ask. AI can't follow reasoning it can't see.
>
> So in Parley, the reasoning is part of the documentation. On a phone, Table scrolls sideways and never turns into cards, because people couldn't compare down a column. AI can look that up before it builds a table, or before it suggests changing one.

### 3. The proof

> **Same tasks: 21 button styles without Parley, 6 with it**
>
> I gave AI three screens to build, three times each, with Parley and without. Across nine screens, text colours went from 32 to 6 as well.
>
> Here's one of the three, an expense form. Without Parley it came out yellow, then blue, then green. It had no brand rules to follow, so some of that gap is about having any system at all.
>
> Consistency had a price. At Claude's pay-as-you-go API prices, the nine screens would cost $8.79 with Parley and $5.19 without, because the AI reads a lot of Parley before it starts. They took about the same time, near three minutes each.
>
> [See all 18 screens and the method](https://parley.johncowen.co.uk/evidence/)

*Show: the expense form, three without and three with.*

### 4. What's in it

> **The parts that aren't buttons**
>
> **MCP server**
> AI tools can look up a component's props, guidance and tokens before they write a line, and the decisions behind them, each marked with whether it still stands. Public, with no sign-in.
> [Connect your AI tool](mcp.md)
>
> **Figma and code, in step both ways**
> 809 tokens, the same in Figma and code. Change a value on either side and the sync skill diffs them, asks which to keep and writes the change across.
> [How the sync works](../figma/README.md)
>
> **Component evaluation**
> 18 checks against a fixed rubric, in Figma and in code. AI gathers the evidence. A script works out the verdict.
> [Read the rubric](../.claude/skills/parley-component-eval/rubric.json)
>
> **Prompt tests**
> 31 prompts with saved answers, most of them written by Claude as it built each component. Every change checks them for invented classes and hard-coded values, and another AI tool's answers can go through the same check.
> [See the prompts](../tests/prompts/README.md)
>
> **Proposals**
> New ideas are built for real, but where nothing in the system can import them. Then they're promoted or deleted, and the reasons go in the log.
> [How a proposal works](proposals.md)
>
> **AI components**
> PromptField, AiAnswer and AiLabel, for products that need to be clear about what AI made. They only ever say "AI", never a model's name.
> [See all three](https://parley.johncowen.co.uk/components/#ai)

*Show: the colour demo, with Figma and code. Its caption:*

> Pick a colour for the primary button and follow it from the token, to the Figma variable, to the button.

### 5. Case in point

> **Table, from gap to component**
>
> Parley is for data-led software, and on the morning of 30 December 2026 it had no table. Card and Grid both told people to use one.
>
> **The gap.** During an inspection, a new AI session built three screens with Parley and had to write its own table. Two of Parley's own pages already had theirs.
>
> **The scope.** I agreed a real HTML table with a required caption. Sorting, selecting rows and a compact size were left out.
>
> **The build.** AI drew it in Figma and wrote it in code, with the same names and values.
>
> **The checks.** The evaluation caught a Select almost vanishing on a tinted row, at 1.03:1. Those rows no longer have a tint.
>
> **The result.** Two days later, in the test above, AI chose Table for five of its six lists.

*Show three real artefacts, with these captions:*

> The log entry: what was decided, and what was left out. [Read it](decisions.md)
>
> The guidance: when to use Table, and when not to. [Read it](../src/components/Table/Table.guidance.md)
>
> The verdict, from two new evaluations on 1 January 2027: **FAIL, then PASS**. The build had changed one value in the CSS, and on a phone that faded part of a link's focus ring. Every test had passed, because the tests used the CSS from before the build. AI fixed it and added a test for the built CSS, and a fresh session evaluated Table again. It passed, with 89 to 97 out of 100. It isn't perfect: on dark and brand backgrounds, you can't see a quiet button's hover in a tinted row.

### 6. Whose turn is it?

> **One corner marks who's speaking**
>
> In its second week, Parley was well built and generic. Decoration would have been the quick fix, and the first thing to go once a page got busy. I wanted character that carried information.
>
> A parley is a conversation, so the shape that identifies it marks whose turn it is to speak. I call it the beak. Buttons and dialogs have it, and so does the selected tab. A text field gets it while it has focus, because then it's your turn.
>
> **Where I took it off**
> Cards come in sets, and the corner was the first thing you saw in a grid. It helped make alerts louder than anything around them. On an 18px checkbox it was too small to read.
>
> **The blink**
> Things you choose with have an eye instead. Switches, radios and selects blink when you change them. They never blink on hover, or if you've asked for less motion.
>
> "Add some personality" can't be checked. "One beak per object, and only on things that speak" can.

*Show: a text field to click into, a button, a dialog and a switch, all live. Captions:*

> Click into the field and its corner opens.
>
> Change the switch and it blinks.

### 7. Design decisions

> **Four calls you might disagree with**

> **One look, and no themes**
> Parley had four token layers so that it could support a second brand. Nothing used it, so I took themes out and went back to three. Two brands can't share one codebase now, and I think the simpler tokens are worth it.

> **No Tailwind, even though AI is better at it**
> AI has seen far more Tailwind than Parley. I kept named classes, because you can find a style, read it and see what changing it will affect. AI mostly uses the components, so it rarely has to write CSS.

> **Menu, before anything needed it**
> I usually wait until two places need the same thing. Menu had none. Select's guidance told people not to use it for actions, and there was nothing else to send them to.

> **One gradient, and it means AI**
> Parley's principles ruled out gradients: they date quickly, and most mean nothing. I allowed one, around the field where you ask AI and the answer it gives. If it spreads to anything else, it stops working.

> [Read all 52 decisions](decisions.md)

### 8. Where it's at

> **Alpha, and one person's work**
>
> I build Parley with AI, and no other team has used it.
>
> **The inspection.** AI scored it 78 out of 100 on 30 December 2026, using Brad Frost's design system inspection. Best practices, shared language and orchestration came out highest, at 9 out of 10. Feedback and adoption was lowest, at 6. [Read the full report](https://parley.johncowen.co.uk/inspection/)
>
> **The test.** Claude helps to build Parley, and it also built and measured the 18 screens. They passed the same accessibility checks with or without Parley. [Read the results](../tests/fair-test/RESULTS.md)
>
> **Not checked yet.** Disabled people haven't tested it. The last VoiceOver check was a short one on 12 December 2026, before most components changed. The automatic tests only run in Chromium.
>
> **Missing.** A status label, which AI had to make for itself on six of its nine screens with Parley. A layout for two unequal columns. Version numbers.
>
> **Next.** Generative UI: AI answering a question with a screen it assembles from Parley's components while you wait. After that, scanning the projects that use Parley, to see what they had to make for themselves. Neither is built. [See the roadmap](roadmap.md)

### 9. Look inside

> **Look inside**
>
> [Browse the components](https://parley.johncowen.co.uk/components/)
> [Open Storybook](https://parley.johncowen.co.uk/storybook/)
> [Read the code on GitHub](https://github.com/uxsw/parley)
> [Connect your AI tool](mcp.md)
> [Take a copy and make it yours](rebranding.md)
>
> Much of how Parley works comes from Brad Frost's [AI and design systems course](https://aianddesign.systems). Lou Manning's [Waypoint](https://loumanning.com/explorations/waypoint) gave me the idea of telling it as a case study.

---

## Components page

> **Components**
>
> 28 components and 3 recipes, all in alpha. Most are live here. Each name links to its guidance and code.

*Search label:*

> Find a component

*Groups:*

> **Actions and navigation**
> Button, Menu, Tabs, Link
>
> **Forms**
> TextInput, Select, Combobox, Textarea, RadioGroup, Checkbox, Switch, Fieldset
>
> **Content and feedback**
> Table, Accordion, Card, Alert, Dialog, Skeleton
>
> **AI**
> PromptField, AiAnswer and AiLabel. These examples don't send anything to AI.
>
> **Layout and parts**
> Stack, Grid, Container, Frame, MainNav, Field, Icon
>
> **Recipes**
> Header, Footer and Showcase: components already arranged for part of a page.

> **What every component comes with**
>
> - Tokens for every value it uses
> - Guidance that says when to use it, and when not to
> - A story for each variant, size and state, scanned for accessibility on four surfaces
> - Contrast checks that stop the build if a pairing fails
> - A matching Figma component, apart from the layout primitives
>
> Something missing? [Read the gap log](site-gaps.md)
