---
name: AiLabel
status: alpha
summary: The letters AI, to mark something AI made or a place to ask it. Can open a short explanation of how AI was used.
css: pl-ai-label
react: AiLabel
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy?node-id=158-102
---

## When to use

- On something AI wrote or made, such as an answer or a summary. Give it an explanation.
- In a place where people ask AI something, as a plain mark.

## When not to use

- As decoration, or to make a feature sound clever.
- To start something, such as "Ask AI" or "Write it again". Use a Button.
- For any other status or category. Damson and these letters only ever mean AI.
- On text a person wrote, even if it sits beside something AI wrote.

## With and without an explanation

- With content inside, it's a button with an outline. Pressing it opens the content in a small panel.
- With nothing inside, it's a mark. It has no outline and can't be pressed.
- Never rely on people opening the panel. If AI could be wrong, say so in plain text beside what it made too.

## Writing the explanation

- Say what AI did, what it worked from, and whether a person checked it. One or two sentences is usually enough.
- Say "AI", never the name of a model.
- Add a Link if there's more to read. For anything longer, or anything people must answer, use a page or a Dialog.

## Placement

- Put it at the end of the heading row, on the thing it describes. Label the whole answer once, not every paragraph.
- Put it beside a heading or a paragraph, never inside one.
- The panel opens below the label, or whichever way has room.

## Accessibility

- Enter and Space open and close the explanation. Escape closes it, and so does a press outside.
- Tab goes into any links in the panel, then on to the rest of the page, which closes it. Focus stays on the button when it opens.
- Screen readers hear `label` and whether it's open. The default is "AI: how this was made". Name the thing if there
  are several on a page, such as "AI: about this summary", and always start with "AI".
- On a touchscreen, the area to press is 44px, though it looks the same. Leave room around it.
- The outline, not only the colour, shows that it can be pressed.
- With reduced motion the panel fades in and doesn't grow.

## Examples

```tsx
<Stack direction="row" gap={3} align="center">
  <h3>Summary</h3>
  <AiLabel label="AI: about this summary">
    <p>AI wrote this from the last 30 days of support messages. No one has checked it.</p>
  </AiLabel>
</Stack>

// Only a mark
<AiLabel />
```

```html
<button
  class="pl-ai-label pl-ai-label--button"
  type="button"
  aria-label="AI: about this summary"
  popovertarget="about-summary"
>
  AI
</button>
<div class="pl-ai-label__panel" id="about-summary" popover>
  <p>AI wrote this from the last 30 days of support messages. No one has checked it.</p>
</div>

<span class="pl-ai-label">AI</span>
```
