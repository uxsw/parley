---
title: AI look
component: new
status: in-review
question: Should Parley have its own look for asking AI something, and for what AI writes?
figma: Not drawn in Figma yet (made in code first, because the movement is part of the idea)
author: John Cowen
opened: 2026-12-28
---

**Accepted on 28 December 2026** (see `docs/decisions.md`). It stays here as the reference while its components are
built one at a time, then it's deleted.

## Why

More products built with Parley will have AI in them. People should be able to tell when they are asking
AI something, and when they are reading something it wrote.

The Ask page is the first place this comes up, and today it falls short. It looks like any other search,
nothing says AI is involved until the answer has finished, and an answer can't be stopped.

## What changes

One rule: **the gradient edge and the letters "AI" mean AI, whether you're asking it something or reading what
it wrote.** Neither is ever decoration.

- **Prompt field.** A text box with a 2px gradient edge, the letters "AI" at the start and a round send button
  inside. It grows up to six lines. Enter sends, and Shift and Enter starts a new line.
- **Round ends and no beak.** Every other field has 8px corners, and a beak while you type. This one is a
  different kind of conversation, so it has a shape of its own that also fits the round button. A longer
  question keeps the same corners.
- **A soft focus ring.** A pale ring touches the edge, and the edge gets 1px thicker. Parley's usual outline,
  with its gap, made a second line around the gradient.
- **The movement has a meaning.** The edge is still at rest, sweeps once when the field takes focus, and
  keeps moving only while AI is working. With reduced motion it never moves.
- **Stop.** The send button turns into Stop while AI is working.
- **AI label.** The letters "AI" on an answer. Pressing them explains how it was made. _Built on 28 December 2026, so
  this proposal now uses the real one._
- **Answer.** Card's shape with a 1px gradient edge, thinner than the field's so the field still comes first. It
  never moves. Labelled as soon as it's asked for, with a reminder under it from the first word. The reminder
  is plain text, because people may never press the label.
- **Skeleton.** Lines standing in for text on its way. It's neutral, so it can be used for anything. _Built on 28
  December 2026, so this proposal now uses the real one._
- **Suggestions** need nothing new. They are Button's round shape, which has no beak, so a row of them is
  quieter.

What isn't AI stays plain. The sections of documentation under an answer come from an ordinary search, so they
have no label.

It always says "AI", never the name of a model. A product can name its own feature, as Parley does with
Polly, but the words "AI" stay.

## Exceptions this needs

These go against rules in `docs/design-foundations.md`, which would have to change:

- **Gradients.** They are on the list of what Parley is not. This would allow one, only on the edge of a
  prompt field and of an answer from AI.
- **The beak on fields you type in.** A prompt field would be the one that never has it.
- **The focus style.** It's the same everywhere today. This field would have its own.
- **Something that loops.** Only a loading button's spinner does today. The edge and the skeleton would join
  it, for the same reason: something is in progress.
- **Damson gets a job.** It has been in the palette without one. It would mean AI, so it couldn't be used for
  anything else. It keeps the gradient away from the purple and blue that other products use.

## Proposed tokens

From `tokens.json`. Sizes, type and spacing all point at existing tokens. The new values are:

| Token                                     | Light surfaces               | Inverse    | Brand     |
| ----------------------------------------- | ---------------------------- | ---------- | --------- |
| `color.ai.edge.start`, `middle` and `end` | ember, damson and petrol 600 | the 400s   | the 200s  |
| `color.ai.text`                           | damson 700                   | damson 200 | white     |
| `color.ai.halo`                           | petrol 200                   | petrol 600 | ember 900 |
| `color.ai.tint`                           | damson 100                   | damson 800 | ember 800 |

Fields are white on the brand surface, so the send button there also needs its own colours
(`color.ai.on-brand.send.*`). The usual primary button would be white on white.

Every colour in the edge has at least 3:1 contrast with the surface around it. Also new: `duration.sweep`
(1200ms), `duration.flow` (4000ms) and `prompt-field.rows-max` (6).

## Decided already

Agreed with John on 28 December 2026:

- The gradient goes on the prompt field and the answer, not on buttons or suggestions. It was the field only at
  first. The answer was added after seeing the proposal.
- The prompt field has fully round ends and no beak.
- The focus ring is soft and touches the edge, in place of an outline with a gap.
- No sparkle icon. Research disagrees on whether people link it to AI, but agrees it needs words beside it.
- One question at a time, not a conversation.
- People without the Ask page's password see the AI look too, because it explains why there is one.

## Open questions

- **Is the focus ring clear enough on light surfaces?** The ring itself has less than 3:1 contrast there, so
  people rely on the thicker edge and the text cursor too. On the inverse and brand surfaces it has 3:1. Test it
  with people who use a keyboard. The evaluation rubric asks for 3:1 on every surface, so settle this before
  PromptField is built.
- **Should every field have this ring?** Theirs sits on the border, so it has no double line, and this
  proposal leaves them alone. It's on the roadmap.
- **Will people press the AI label?** It now has an outline all the time. Watch whether that's enough.
- **Long suggestions on a phone.** Button's round shape is tight around two lines of text. Keep suggestions
  short, or give Button more room when its label wraps.
- **Should Stop stay ember?** Ember acts, and stopping is an action, but it's the quieter of the two.

## To promote

If this is accepted, one component at a time with `/parley-component`, starting with the ones the others need:

1. Add the exceptions above to `docs/design-foundations.md`. _Done._
2. Add `color.ai.*` to every file in `tokens/semantic/surface-*.json`, `duration.sweep` and `duration.flow` to
   `tokens/primitive/motion.json`, and contrast pairs to `scripts/build-tokens.js`.
3. Build **Skeleton** (_done_), **AiLabel** (_done_), then **PromptField** and **AiAnswer**, each through the full component
   pattern.
4. Add the icon roles `send` and `stop` to `icons/contract.json` and both sets.
5. Use them on the Ask page, and change "Written by Claude" to "Written by AI".
6. Write an article for the website on how Parley presents AI, and why.
7. Delete this folder, run `npm run ai-docs`, and record the decision in `docs/decisions.md`.
