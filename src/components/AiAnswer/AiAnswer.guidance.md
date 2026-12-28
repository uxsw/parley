---
name: AiAnswer
status: alpha
summary: Something AI wrote, with a gradient edge, the letters AI and a reminder that it can be wrong. Shows it arriving, stopped or failed too.
css: pl-ai-answer
react: AiAnswer
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy?node-id=163-77
---

## When to use

- For an answer to a question someone asked AI, usually with PromptField.
- For something AI wrote without being asked, such as a summary of a report.

## When not to use

- For anything a person wrote, or that an ordinary search found. Use a Card or plain text, even right beside an answer.
- For a sentence or two of AI's words inside something else. Put an AiLabel beside its heading.
- To make a box stand out. The gradient edge means AI, and nothing else.
- When there is no answer at all, such as a limit reached or an error before the first word. Use an Alert.
- Inside a Card, or with a Card inside it.

## Stages

Set `status` as the answer goes along:

- `waiting`: as soon as the question is sent. Shows a Skeleton, and says that AI is writing.
- `writing`: from the first word. The reminder is there from then on.
- `done`: finished.
- `stopped`: the person pressed Stop. What was written stays.
- `failed`: it broke off part of the way through. What was written stays, with a message. Leave the question in the
  field, so people can ask again.

It keeps three lines of space until it ends, so the first words don't make the page jump.

## Content

- `about` is required. Say what AI did, what it worked from, and whether a person checked it. It opens from the AI label.
- Change `note` to say what to check the answer against: "Written by AI from this report. Check the figures before you
  share them." Always say that AI wrote it and that it can be wrong.
- Say "AI", never the name of a model.
- If you know where an answer came from, list the sources under it, outside the box.
- Set `title` to what it is: "Answer", "Summary". Not the question, which goes in a heading above.

## What goes inside

- Paragraphs, bulleted and numbered lists, and short pieces of code. They are spaced for you.
- Turn AI's text into elements yourself, and never put it on the page as HTML. It could contain anything.
- Ask AI for short answers without headings, tables or blocks of code. They have no style here.

## Accessibility

- It can't tell a screen reader that an answer has started or arrived. Say so in an element with `role="status"` that is
  always on the page: "AI is writing an answer…", then "Answer ready.", "Stopped." or what went wrong.
- Never make the answer itself a live region. Screen readers would read every word as it arrives, over and over.
- Don't move focus to the answer. People may be typing their next question.
- The title is a real heading, so people can jump to it. Set `headingLevel` to fit the page (default h3).
- With several on a page, give each AI label its own name: `aboutLabel="AI: about this summary"`. Start with "AI".
- The edge never moves. The Skeleton's light stops with reduced motion, and the words still say what is happening.
- When it fails, an icon and words say so, not only the red.

## Examples

```tsx
<p className="pl-visually-hidden" role="status">
  {announcement}
</p>;
{
  status && (
    <AiAnswer
      status={status}
      about={<p>AI wrote this from our help pages. No one has checked it.</p>}
      note="Written by AI from our help pages. It can be wrong, so check the pages below."
    >
      {paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
    </AiAnswer>
  );
}
```

```html
<div class="pl-ai-answer">
  <div class="pl-ai-answer__header">
    <h3 class="pl-ai-answer__title">Answer</h3>
    <button
      class="pl-ai-label pl-ai-label--button"
      type="button"
      aria-label="AI: about this answer"
      popovertarget="about-answer"
    >
      AI
    </button>
    <div class="pl-ai-label__panel" id="about-answer" popover>
      <p>AI wrote this from our help pages. No one has checked it.</p>
    </div>
  </div>
  <div class="pl-ai-answer__content" aria-busy="false">
    <p>You can change the date until the day before delivery.</p>
  </div>
  <p class="pl-ai-answer__note">Written by AI. It can be wrong, so check anything important.</p>
</div>
```
