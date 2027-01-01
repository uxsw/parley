# Home, Components and Evidence: spec

**Status: provisional, 1 January 2027.** John approved the words in the [home page copy](home-copy.md), and these rules come from
what worked while writing it. They're on trial: change one when it makes the page worse, and say so here. They replace an earlier version
from the same day, in which home spoke to colleagues and clients and led with what AI makes possible.

These are pages on [Parley's website](site-brief.md).

## One job each

Each story is told in full on one page only. The others can mention it in a line and link to it.

| Page | Its job | Who it's for first |
| --- | --- | --- |
| **Home**, `/` | A case study, by a designer with a point of view about design systems and AI | People who work on design systems |
| **Components**, `/components/` | A catalogue: find a component, try it, follow it to its guidance | Anyone building with Parley |
| **Evidence**, `/evidence/` | The detail behind the claims | Anyone who wants to check |

**What a visitor to home should think:** they've thought hard about this, they've built the difficult parts, and I want to look inside.
Taking a copy comes second, and is at the bottom.

## What's on them

**Home**

| Section | What it shows |
| --- | --- |
| **1. Opening** | What Parley is for, the wall of components, and five facts that each link to their proof |
| **2. Why it exists** | The argument: making components got quick, deciding didn't. Beside it, a real answer from the decisions lookup |
| **3. The proof** | One task, three times without Parley and three times with it, then what it cost |
| **4. What's in it** | Six parts that aren't components, and a colour to follow from token to Figma to button |
| **5. Case in point** | Table, from gap to component, with its log entry, its guidance and its verdicts |
| **6. Whose turn is it?** | The beak and the blink, to try |
| **7. Design decisions** | Four that people might disagree with |
| **8. Where it's at** | The caveats, together |
| **9. Look inside** | Five ways in, and the credits |

**Components:** a short introduction, one search, every component by what it's for, what each one comes with, and a link to the
[gap log](site-gaps.md). The build fails if a component isn't in a group, so a new one can't be left off.

**Evidence:** all 18 screens, what Parley would lose without AI, how the site does for keyboard and screen reader users, what isn't known
yet, and ways to try it.

## Rules for the words

- Write "I" for opinions and decisions. Say when AI did the work.
- Claim first, then the evidence. Name the thing: "Table", not "a component".
- Headings say something specific. "Same tasks: 21 button styles without Parley, 6 with it", not "Consistency".
- Use the words people in the trade use, without explaining them.
- Keep the caveats together in "Where it's at". Put one beside a claim only if the claim would mislead without it, as with the cost of the
  test and its lack of brand rules.
- Vary the length of sentences.
- Never invent a user, praise or a number. Nothing that isn't built is shown as working.

## Rules for the figures and quotes

- Every named part links to the real thing.
- Counts come from the repo when the page is built, and so do quotes from the log and the guidance. The build fails if a quoted line goes.
- Typed in by hand: what the test cost, the saved prompts' author, and Table's two verdicts. Check them if the test, the prompts or Table's
  evaluation is run again.
- Date anything from the inspection, and say that AI did it. Credit Brad Frost and Lou Manning.
- The [fair test](../tests/fair-test/RESULTS.md) didn't find that Parley makes AI's screens more accessible, so never say it does.

## Rules for the layout

- A section opens with its introduction straight under the heading, never beside it.
- Two columns are for words beside the thing they describe, and only where there's something real to show.
- Hairlines separate things, from the Guardian. Boxes are only for things to look at or try.
- Show the real thing: a live component or a quote from a file, not a picture of one.
- The components lead. The parrot appears once, at the end, besides its tile on the wall.

## Accessibility says how it was checked

On Evidence, each claim says whether it was checked by a test, by a person, or not yet. John checks with VoiceOver, using the
[checklist](voiceover-checklist.md), and until then the page says "not yet". It never says "fully accessible" or "WCAG compliant",
because nobody has checked every criterion.

## Done when

They're live, they work on a phone and by keyboard, every claim links to its proof, and John has done the VoiceOver check.
