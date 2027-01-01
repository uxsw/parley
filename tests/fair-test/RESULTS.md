# The fair test: results

Run on 1 January 2027 with Claude Opus 5.6, in new Claude Code sessions. All 18 screens are in `runs/`, just as the AI made them, and every
number is in `results.json`. How it was done, and what it can't show, is in the [plan](README.md).

**In short:** the AI built working, accessible screens with or without Parley. The difference was whether they looked like one product.

|                                                  | With Parley | Without  |
| ------------------------------------------------ | ----------- | -------- |
| Screens that work                                | 9 of 9      | 9 of 9   |
| Screens where axe found accessibility problems   | 0           | 0        |
| Keyboard stops where you can't see where you are | 0 of 86     | 0 of 137 |
| Screens that scroll sideways on a small phone    | 0           | 0        |
| Different button styles                          | **6**       | 21       |
| Different text colours                           | **6**       | 32       |
| Different text sizes                             | **6**       | 16       |
| Different corner styles                          | 8           | **5**    |

## What it means

- **Parley didn't make the screens more accessible.** This AI did as well on its own, by these checks. They only looked at each screen as it
  first opens, not at its dialogs and error messages.
- **Parley kept them consistent.** Without it, the expense form came out yellow, blue and green on three tries.
- **Parley has more corner styles on purpose.** Its buttons, fields and tabs each have their own.
- **The AI had less to write.** With Parley it wrote about 540 lines of CSS in all. Without, about 4,300, which a team would have to look after.
  We didn't plan to measure this.
- **The AI used more with Parley.** At Claude's pay-as-you-go API prices, nine screens come to about $8.79 with it and $5.19 without. That's
  Claude Code's own estimate, not a bill: a subscription such as Claude Pro covers the runs within its usage limits. The AI reads a lot of Parley
  before it starts. The time was about the same, near three minutes a screen.

## Be fair about it

- The AI without Parley wasn't given any brand colours or rules. A page of brand guidelines might have closed some of the gap.
- It's one AI tool and nine screens each way.
- It isn't independent. Claude, which helps to build Parley, planned it, made the screens and measured them.

## Changes to the measuring after the run

Both were faults in `measure.js`, found because the first numbers looked wrong. No screen was changed or made again.

- It used an old copy of Parley's styles, from before Table existed, so four Parley screens seemed to scroll sideways.
- It stopped counting keyboard stops at a date field, on both sides.

## Still to do

A person who doesn't know Parley looks at `set-a.png` and `set-b.png`, without being told which is which, and says which looks like one product.
