# The AI and design systems page: spec

**Status: approved by John, 1 January 2027, then redirected by John the same day.** The first versions argued that AI needs a design
system, and dwelt on risks and limits. John wanted a page that shows what Parley can do because AI is at its core. This spec is for
that page, and the evidence page behind it.

Job 8 on the [roadmap](roadmap.md), and pages on [Parley's website](site-brief.md). The reference is Lou Manning's
[Waypoint case study](https://loumanning.com/explorations/waypoint): a confident opening, then one capability at a time, each with proof.

## What it is

A page that sells Parley as an AI and design system: what it does, the rails around it, and what it makes possible next.

**The one idea to leave with:** AI isn't a tool we used to make Parley faster. Putting it at the core allows things that were too slow to
do by hand, or couldn't be done at all. Checks and people decide what gets through.

## Who it's for

People deciding whether to put money and time into this: leaders, clients, and the colleagues who have to convince them. They
have heard the hype, and want to know what's different and whether it's real.

The home page keeps its own job: helping practitioners decide whether Parley suits them. This page links there, and doesn't repeat it.

## What it isn't

- **A pitch for adopting Parley.** The next step we want is a conversation, not a copy of the repo.
- **A promise of savings.** We haven't measured time or money, so the page says so and gives no figures for them.
- **A claim that Parley is ready for a whole organization.** It's in alpha, one person works on it, and no other team uses it.
- **Another inspection report.** It uses a few results and links to the [inspection](../www/src/pages/inspection.astro).
- **A copy of Waypoint.** We share its aim. The structure, words and examples are our own.

## What's on them

**The main page** is positive and brief. Each claim sits beside its proof.

| Section | What it shows |
| --- | --- |
| **1. Opening** | What Parley is, beside the real answer AI gets when it looks up a component |
| **2. What AI does in Parley** | Four powers: it builds screens that match, keeps design and code in step, helps check the quality, and finds what's missing |
| **3. How Parley is governed** | The rules, skills, proposals, decisions, inspection and live guidance, each with a link |
| **4. What comes next** | Generative UI, and learning from every team. Neither is built, and the page says so |
| **5. Status** | One line: alpha, one person, no other teams. It links to the limits on the evidence page |

**The evidence** is for someone who wants to check.

| Section | What it shows |
| --- | --- |
| **1. The same tasks, with and without Parley** | All 18 screens, and why the test wasn't perfect |
| **2. One change, from start to finish** | How Parley got its table, and who did what |
| **3. Take the AI out** | What's left without AI, and what you'd lose |
| **4. These pages, reviewed** | What was missing, the compromises we agreed, and how the pages do for keyboard and screen reader users |
| **5. What I don't know yet** | Cost, other teams, disabled people and other AI tools |
| **6. Try it yourself** | [Ask Parley](search.md), the components, connecting an AI tool, and the inspection |

### Nothing is shown as working before it works

Anything that isn't built stays in "What comes next". When it's built, it moves up to the powers, with proof.

### "These pages, reviewed" stays small

John's idea: show the principles working on a real page, without going overboard. It has two parts.

**Gaps and compromises.** A table of five rows at most, taken from [what the site found missing](site-gaps.md):

| Column | What it says |
| --- | --- |
| What we found | The gap, in plain words |
| What we did here | The compromise on this page, and that it was agreed |
| What happens next | Now, next, later or not planned, with the reason. It matches the [roadmap](roadmap.md) |

**Accessibility.** One short list, each with how it was checked (by a test, by a person, or not yet) and when:

- **Keyboard:** everything can be reached and used, in a sensible order, and you can always see where you are.
- **Screen reader:** the headings, links, table and expanding rows make sense when they're read out.
- **Seeing it:** contrast, zooming in, and a narrow screen.

A test can't say whether a page makes sense when it's read out. John does that check with VoiceOver, using the
[checklist](voiceover-checklist.md), and until then the page says "not yet". The list doesn't say "fully accessible" or
"WCAG compliant", because nobody has checked every criterion.

This section is written last, from the real review of the finished page. Longer detail goes in an Accordion.

### "Take the AI out" has to be true

John's point is that you can't take AI out of it and still have the system. Someone could check that, because the components work in a
browser with no AI at all. So the page says what would really happen:

- **Still there:** the components, tokens, Figma library, written guidance and automatic checks.
- **Gone:** tools that build from the real components when asked, answers in your own words, and jobs such as comparing Figma with
  code or reviewing a component against the same questions each time.
- **The point:** you'd have a library, and people would have to do the joining up by hand. That's the work that usually gets dropped.

## Rules for the words and figures

- Plain words for someone who has never used a design system. Explain MCP and tokens the first time, or leave them out.
- Every claim links to something a visitor can open.
- Figures come from the build or the inspection's own file, never typed into the page. The inspection is from 30 December, and some of its
  counts have already changed, so date any that come from it.
- Say that AI did the inspection, and that it also helps to build Parley.
- Credit Brad Frost for the inspection and the ideas from the course, and Lou Manning for prompting the page.

## How it's built

- Parley's components and recipes first: Header, Footer, Container, Grid, Card, Table, Accordion, Button and Link.
- Likely gaps, to log in [what the site found missing](site-gaps.md): a large figure with a label, a status, two unequal columns, and a
  numbered sequence of steps. The first three are already logged, so this page may be the reason to build them.
- Addresses: `/ai-and-design-systems/`, which is "Why AI" in the navigation, and `/ai-and-design-systems/evidence/`, which the
  short page links to.

## How we'll know it worked

**What John wants:** people at work get in touch, ask questions, or want to try this in client work.

- Three conversations started by the page within a month of sharing it.
- After two minutes on it, a colleague who isn't a designer can name two things Parley does because of AI, and one that's still to come.
- Someone could use its wording in a client pitch without John in the room.

**Done when:** it's live, works on a phone and by keyboard, every claim links to its proof, John has done the
VoiceOver check, and one colleague has done the two-minute check.

## Decided, and still to decide

1. **The fair test is done** (1 January 2027). See the [results](../tests/fair-test/RESULTS.md). AI built working, accessible screens with or
   without Parley, but with it nine separate screens looked like one product. It's the proof for the first power, consistency, shown with
   two sets of screens. It must not say Parley makes AI's work more accessible, and it says what the test didn't cover.
2. **"One change" follows Table**, unless John prefers another. AI and the website both lacked one, so it was logged, built and recorded
   within days.
3. **No contact link for now** (John, 1 January 2027). Conversations will come from John sharing the
   page, so it can go live without one. The footer still links to John's website.
