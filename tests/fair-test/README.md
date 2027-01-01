# The fair test: does Parley make a difference?

**Status: run on 1 January 2027.** See the [results](RESULTS.md). This plan was written first, so that the results couldn't change
what counted as a good one.

The [AI and design systems page](../../docs/site-ai-page.md) needs evidence. We know AI can build well with Parley. We don't know whether
it would have done just as well without it.

## How it works

The same three tasks go to the same AI, in two ways:

|                 | With Parley                                     | Without                                |
| --------------- | ----------------------------------------------- | -------------------------------------- |
| The task        | The same words                                  | The same words                         |
| What it can use | React, and Parley through its public MCP server | React and its own CSS                  |
| What it's told  | "Build it with Parley"                          | "Build it with React and your own CSS" |

Each task is done three times each way, so 18 screens in all. AI gives a different answer each time, and one run could be luck. Every screen
is made in a new session, in an empty folder, with no sight of this project or the other screens. That's how drift happens in real
teams: different people, asking on different days.

The tasks are ordinary work screens for the same made-up company. Two of them need a status label, which Parley doesn't have, so they aren't
chosen to suit it.

## What we measure

`measure.js` opens each screen in a browser and counts. None of it asks whether a screen uses Parley, as only one side could pass.

| Question                                   | How it's measured                                                                                        |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Does it work?                              | It builds, and opens without errors                                                                      |
| Is it accessible?                          | Problems found by axe, on a wide and a narrow screen                                                     |
| Can you see where you are with a keyboard? | Press Tab through the first screen, and count the stops where nothing visibly changes                    |
| Does it fit a small screen?                | No sideways scrolling at 320px wide                                                                      |
| Do the screens look like one product?      | How many different text sizes, text colours, corners and button styles the nine screens use between them |

Then a person who doesn't know Parley looks at the screens, without being told which is which, and says which set looks like one product.

## What it can't show

- Whether Parley saves time or money.
- Whether it works for disabled people. axe finds only some problems.
- Whether another design system would do as well, or which part of Parley helps most. That would take a third group, with Parley's components
  but no guidance.
- How other AI tools would do. This is one tool, and a small test.

## Rules

- All 18 screens are kept and counted, including failures. Nobody edits one, or runs it again because it looks bad. A run is only repeated if the
  tool itself breaks, such as losing its connection, and that is written down.
- The results are published whatever they say.

## Run it

1. Sign in to the `claude` command: `claude auth login`
2. `sh tests/fair-test/run.sh`, which makes the screens in `runs/`. Running it again only makes the ones that are missing.
3. `node tests/fair-test/measure.js`, which prints the results and saves them in `results.json`.
