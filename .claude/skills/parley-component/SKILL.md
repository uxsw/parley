---
name: parley-component
description: Build a new Parley component, or review and refresh an existing one, the same way each time, from research to code, Figma and the decisions log. Use when someone asks to add, build, review, refresh or standardise a component. To only score one, use parley-component-eval. To only sync tokens, use parley-figma-sync.
---

# Build or refresh a component

This is the order of work. The rules live elsewhere, so read them there and don't copy them here:

- `CLAUDE.md`: what a component is made of, and the hard rules
- `docs/design-foundations.md`: how it should look and move
- `.claude/skills/parley-component-eval/rubric.json`: what it will be judged on
- `figma/README.md`: how Figma components are built

Work on **one component at a time**. If a decision affects others, add it to "Refining the components"
in `docs/roadmap.md` and leave them alone. The exception is a fault that can only be fixed in another
component: fix it there and say so.

Explain choices in plain words: the person may be a designer who doesn't read code.

## 1. Look before changing anything

1. Check the branch. If it's `main`, or belongs to other work, ask to start a new one, named as
   `CLAUDE.md` says.
2. Read what Parley already says: the component's entries in `docs/decisions.md`, anything waiting for
   it in `docs/roadmap.md`, and any proposal for it in `proposals/`. Don't reopen a settled decision
   without a new reason.
3. Read the two or three components most like it, code and guidance. Match their prop names, sizes,
   states, error handling and touch sizes, or have a reason not to.
4. Read the outside guidance:
   - **02UI**, `https://02ui.com/components/<name>/`. Its names differ: Dialog is `modal`, Alert is
     `banner`, TextInput is `text-field`. The full list is at `https://02ui.com/components/`, with pages
     comparing similar components, such as `compare/tooltip-vs-popover/`.
   - **Modern Web Guidance**, through its skill. Do this every time, for recipes too. Search for each behaviour
     separately, such as "popover exit animation", and not only the component's name.
   - For anything with its own keyboard behaviour, the **ARIA Authoring Practices Guide**, and Radix
     if Parley uses it here.

   If a source can't be reached or has no page, say so. Never fill in what it probably says. Learn
   from these guides; don't copy their code or wording. Where they disagree with Parley, neither is
   automatically right.

5. For an existing component, try it in Storybook against every check in the rubric, and look at its
   Figma page. Reproduce a fault before calling it one.

For a new component, also check that it should exist: could an existing component, or a variant of
one, do the job? Say what will use it.

## 2. Agree the scope

Before editing, give the person a short list:

- **Faults:** what is broken, who it affects, and the fix.
- **Gaps:** what's missing, and whether anything needs it now. If nothing does, suggest the roadmap.
- **Differences from the guides:** which to keep, and why.
- **Design choices:** anything that changes how it looks, moves or is named, with your recommendation.
- **Breaking changes.**

Then wait for an answer. If the look is still open, suggest a proposal (`docs/proposals.md`) instead of
changing the component. "It already holds up" is a good result: don't invent changes to justify the
review.

## 3. Build

Follow the component pattern in `CLAUDE.md`, starting with the tokens. Then:

- Give every fault you fix a test that failed before the fix, where a test can catch it. Where it
  can't, say how you checked.
- Check the finished code against the Modern Web Guidance you read, one "must" at a time, including what it says about
  browsers that don't support something. Note anything you chose not to follow, and why, for step 5.
- Run `npm run ai-docs`, then the checks `CLAUDE.md` lists for finishing a change. Look at the result in
  Storybook too, on every surface: passing tests don't show that it looks right.

Show the person the result in Storybook, and settle the look before drawing it in Figma.

## 4. Update Figma

If nothing visual, no variable and no description changed, say so and skip this. Otherwise:

1. Copy new and changed variables with `/parley-figma-sync`. It doesn't touch drawings.
2. Save a Figma version, then update or draw the component as `figma/README.md` describes: its own page,
   React prop names, everything bound to its variables. Bind new variables by hand.
3. Update the description, then copy it to the annotations. Figma returns descriptions with codes such as
   `&lt;` in them: turn those back into plain characters before writing, or the text garbles.
4. Take a screenshot, and compare it with Storybook, state by state.
5. For a new component, put its URL in the guidance's `figma` field and run `npm run ai-docs` again.

If Figma isn't connected, stop here and list what's left to do. Never report Figma as matching without
looking at it.

## 5. Write it down

- Add an entry at the top of `docs/decisions.md`, in the same shape as the ones there: status, question, outcome,
  why, what changed, where it differs from the guides and why, and Figma.
  If it changes or replaces an older decision, update that one's status, then run `npm run ai-docs`.
- Update `docs/roadmap.md`: remove what's done, add what was put off, and add the component to
  "Untested by a person" if its behaviour or look changed.
- If a new kind of fault turned up that other components could have, suggest a check for the rubric.

## 6. Hand over

Tell the person:

1. What changed, what was left out, and anything that isn't verified.
2. What only they can check: the design, Safari, Firefox, a phone, and `docs/voiceover-checklist.md`.
3. To run `/parley-component-eval <Name>` in a **new session**. Don't score your own work here.

Commit, push or open a pull request only when they ask.
