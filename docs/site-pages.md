# Home, Components and Evidence: spec

**Status: approved by John, 1 January 2027.** It replaces the spec for a separate "Why AI" page. That page was built and
redirected twice the same day, and never went live. Three of its sections covered the same ground as the home page, so John chose to
fold it into home and give the components a page of their own.

Job 8 on the [roadmap](roadmap.md), and pages on [Parley's website](site-brief.md). The reference for the AI story is Lou Manning's
[Waypoint case study](https://loumanning.com/explorations/waypoint): a confident opening, then one capability at a time, each with proof.

## One job each

Each story is told in full on one page only. The others can mention it in a line and link to it.

| Page | Its job | Who it's for first |
| --- | --- | --- |
| **Home**, `/` | Why a design system with AI at its core matters | Colleagues and clients |
| **Components**, `/components/` | What's in Parley, and why you can trust it | Designers and engineers |
| **Evidence**, `/evidence/` | The detail behind the claims | Anyone who wants to check |

**The one idea to leave with:** AI isn't a tool we used to make Parley faster. Putting it at the core allows things that were too slow to
do by hand, or couldn't be done at all. Checks and people decide what gets through.

## Who home is for

People deciding whether to put money and time into this: leaders, clients, and the colleagues who have to convince them. They
have heard the hype, and want to know what's different and whether it's real. Designers and engineers go on to Components, and
Get started is at the end of home.

## What they aren't

- **A pitch for adopting Parley.** The next step we want is a conversation, not a copy of the repo.
- **A promise of savings.** We haven't measured time or money, so the pages give no figures for them.
- **A claim that Parley is ready for a whole organization.** It's in alpha, one person works on it, and no other team uses it.
- **A claim that Parley makes AI's screens more accessible.** In the [fair test](../tests/fair-test/RESULTS.md) AI did as well without
  it. We can say every component is checked, and that Parley kept the screens consistent.
- **A second Storybook.** Components helps people browse and trust what's there. Storybook has the detail.
- **Another inspection report.** They use a few results and link to the [inspection](../www/src/pages/inspection.astro).
- **A copy of Waypoint.** We share its aim. The structure, words and examples are our own.

## What's on them

**Home**

| Section | What it shows |
| --- | --- |
| **1. Opening** | The wall of components, and what Parley is trying to find out |
| **2. Builds screens that match** | One task, three times without Parley and three times with it |
| **3. Keeps design and code in step** | A colour to change, followed from the token to Figma to the button |
| **4. Checks its work, and finds the gaps** | Four components that started as gaps. The checks themselves are on Components |
| **5. How it's made** | The rules, skills, proposals, decisions, inspection and live guidance, each with a link |
| **6. What comes next** | Generative UI, and learning from every team. Neither is built, and the page says so |
| **7. Get started** | How to take a copy, and one line on status: alpha, one person, no other teams |

**Components**

| Section | What it shows |
| --- | --- |
| **1. The components** | All of them, grouped by what they're for. The ones you can try are live, and the rest are a list. One search covers both |
| **2. What every component comes with** | The automatic checks, what they miss, and what AI gets when it looks a component up |
| **3. Small things, big character** | The beak and the blink, to try |
| **4. How gaps get filled** | How Parley got its table and who did what, then what's still missing |

The build fails if a component isn't in a group, so a new one can't be left off the page.

**Evidence**

| Section | What it shows |
| --- | --- |
| **1. The same tasks, with and without Parley** | All 18 screens, and why the test wasn't perfect |
| **2. Take the AI out** | What's left without AI, and what you'd lose |
| **3. Can everyone use this website?** | How the site does for keyboard and screen reader users, and how each was checked |
| **4. What I don't know yet** | Cost, other teams, disabled people and other AI tools |
| **5. Try it yourself** | [Ask Parley](search.md), the components, connecting an AI tool, and the inspection |

### Nothing is shown as working before it works

Anything that isn't built stays in "What comes next". When it's built, it moves up the page, with proof.

### What's still missing stays small

A table of five rows at most, taken from [what the site found missing](site-gaps.md): the gap, where it came up, and what happens
next, with the reason. It matches the [roadmap](roadmap.md).

### Accessibility says how it was checked

Each claim says whether it was checked by a test, by a person, or not yet. A test can't say whether a page makes sense when it's
read out. John does that check with VoiceOver, using the [checklist](voiceover-checklist.md), and until then the page says "not yet".
It doesn't say "fully accessible" or "WCAG compliant", because nobody has checked every criterion.

### "Take the AI out" has to be true

The components work in a browser with no AI at all, and someone could check that. So the page says what would really happen:

- **Still there:** the components, tokens, Figma library, written guidance and automatic checks.
- **Gone:** tools that build from the real components when asked, answers in your own words, and jobs such as comparing Figma with
  code or reviewing a component against the same questions each time.
- **The point:** you'd have a library, and people would have to do the joining up by hand. That's the work that usually gets dropped.

## Rules for the words and figures

- Plain words for someone who has never used a design system. Explain MCP and tokens the first time, or leave them out.
- Every claim links to something a visitor can open.
- Figures come from the build, the test or the inspection's own file, never typed into the page. Date any from the inspection.
- Say that AI did the inspection, and that it also helps to build Parley.
- Credit Brad Frost for the inspection and the ideas from the course, and Lou Manning for prompting the page.

## How we'll know it worked

**What John wants:** people at work get in touch, ask questions, or want to try this in client work.

- Three conversations started by the site within a month of sharing it.
- After two minutes on the home page, a colleague who isn't a designer can name two things Parley does because of AI, and one that's
  still to come.
- Someone could use its wording in a client pitch without John in the room.

**Done when:** it's live, works on a phone and by keyboard, every claim links to its proof, John has done the
VoiceOver check, and one colleague has done the two-minute check.

**No contact link for now** (John, 1 January 2027). Conversations will come from John sharing the site. The footer still links to
John's website.
