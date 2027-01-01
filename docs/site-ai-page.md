# The AI and design systems page: spec

**Status: approved by John, 1 January 2027**, with the review of the page added. The fair test is done, and a first
version of the page is built.

Job 8 on the [roadmap](roadmap.md), and a page of its own on [Parley's website](site-brief.md). John wrote the first version as a
quiz task. This one follows a closer look at Lou Manning's [Waypoint case study](https://loumanning.com/explorations/waypoint).

## What it is

A page that makes the case for building a design system around AI, with evidence. Parley is the example.

**The one idea to leave with:** AI isn't a tool we used to make Parley faster. It's part of how Parley works: it looks things up,
builds from the rules, and helps keep design, code and guidance in step. Checks and people decide what gets through.

## Who it's for

People deciding whether to put money and time into this: leaders, clients, and the colleagues who have to convince them. They
have heard the hype, and want to know what's different, what could go wrong, and how anyone would know it works.

The home page keeps its own job: helping practitioners decide whether Parley suits them. This page links there, and doesn't repeat it.

## What it isn't

- **A pitch for adopting Parley.** The next step we want is a conversation, not a copy of the repo.
- **A promise of savings.** We haven't measured time or money, so the page says so and gives no figures for them.
- **A claim that Parley is ready for a whole organization.** It's in alpha, one person works on it, and no other team uses it.
- **Another inspection report.** It uses a few results and links to the [inspection](../www/src/pages/inspection.astro).
- **A copy of Waypoint.** We share its aim. The structure, words and examples are our own.

## What's on it

| Section | The question it answers | What it shows |
| --- | --- | --- |
| **1. Opening** | What is this? | The one idea, in a sentence or two, and a button to the evidence |
| **2. At a glance** | Is there anything behind it? | Three or four figures, each linked to its proof: the inspection score, contrast checks, and screens a new AI agent built that passed |
| **3. What can go wrong, and what stops it** | Isn't this risky? | A table. Each risk, what usually happens, what Parley does, and where to see it. Risks: AI invents components, design and code drift apart, accessibility is left until the end, and nobody remembers why something was decided |
| **4. Take the AI out** | Isn't it just a design system with AI added? | What's left without AI, and what you'd lose. Parley's own answer to John's point that the two belong together |
| **5. One change, all the way through** | How does it work? | One real component, from a decision to Figma, code, guidance and an AI tool using it, with the check at each step |
| **6. Try it** | Can I see it? | A question to put to [Ask Parley](search.md), and the screens from the AI test |
| **7. This page, reviewed** | Does this work in practice? | The page itself, checked against Parley. What was missing, the compromises we agreed, what happens next, and how it does for keyboard and screen reader users |
| **8. What we don't know yet** | What aren't you telling me? | The limits, plainly: no other teams, few checks by people, one AI tool tested, and AI's work still needs review |
| **9. Before you invest** | What should we do next? | Five questions to ask in your own organization, and a small first pilot: one product, one willing team, and a measure taken before you start |

Sections 4, 6, 7 and 8 are the most Parley, and they answer a skeptic best.

### "This page, reviewed" stays small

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
- Address: `/ai-and-design-systems/`. In the navigation: "Why AI". Both are suggestions.

## How we'll know it worked

**What John wants:** people at work get in touch, ask questions, or want to try this in client work.

- Three conversations started by the page within a month of sharing it.
- After two minutes on it, a colleague who isn't a designer can name two risks this reduces, and one thing we don't know yet.
- Someone could use its wording in a client pitch without John in the room.

**Done when:** it's live, works on a phone and by keyboard, every claim links to its proof, John has done the
VoiceOver check, and one colleague has done the two-minute check.

## Decided, and still to decide

1. **The fair test is done** (1 January 2027). See the [results](../tests/fair-test/RESULTS.md). AI built working, accessible screens with or
   without Parley, but with it nine separate screens looked like one product. So the page's strongest claim is consistency, shown with the
   two sets of screens side by side. It must not say Parley makes AI's work more accessible, and it says what the test didn't cover.
2. **Section 5 follows Table**, unless John prefers another. AI and the website both lacked one, so it was logged, built and recorded
   within days.
3. **No contact link for now** (John, 1 January 2027). The page ends on starting small. Conversations will come from John sharing the
   page, so it can go live without one. The footer still links to John's website.
