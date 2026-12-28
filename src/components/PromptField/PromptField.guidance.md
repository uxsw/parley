---
name: PromptField
status: alpha
summary: Where people ask AI something. A round field with a gradient edge, the letters AI and a send button that becomes Stop.
css: pl-prompt-field
react: PromptField
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy?node-id=161-202
---

## When to use

- For a question or request that AI will answer.

## When not to use

- For an ordinary search, even a clever one. Use TextInput with `type="search"`.
- For a long answer or message that a person will read. Use Textarea.
- To make another field look special. The gradient edge means AI, and nothing else.

## Asking and stopping

- The page keeps the question in `value`. `onSend` gives it back when people press Enter or the send button.
- `onSend` is also called when the field is empty, so you can show an error. Say what to do: "Enter a question."
- Set `working` as soon as the question is sent. The edge starts moving, and the send button becomes Stop.
- `onStop` is required, because people must always be able to stop AI. Keep what it had written so far.
- People can type their next question while AI is working. Enter does nothing until it has finished.
- Leave the question in the field, so people can change it and ask again.
- It's made for one question at a time, not for a conversation.

## Content

- The label says what to ask: "Your question", "Ask about this report".
- The hint says that AI answers, and that it can be wrong. Say what it answers from, if you can: "AI answers from the
  figures in this report. Check them before you share them."
- Say "AI", never the name of a model.
- Offer two or three example questions as small, round, secondary Buttons under it. They stay plain.

## Accessibility

- Enter sends, and Shift and Enter starts a new line. On a phone's keyboard, Enter always sends.
- Enter doesn't send while someone is choosing a word in Japanese, Chinese or Korean.
- Tab goes from the text to the send button. Focus stays on it when it becomes Stop, and back.
- The field can't tell a screen reader that an answer has started or arrived. Say so in an element with `role="status"`
  that is always on the page: "AI is writing an answer…", then "Answer ready."
- With an error, move focus to the field with `ref`.
- Screen readers skip the letters "AI", so the label or hint must say it in words.
- Focus shows as a thicker edge and a soft ring that touches it, in place of the usual outline.
- With reduced motion the edge never moves. The Stop button still shows that AI is working.
- On a touchscreen, the area to press around the send button is 44px, though it looks the same.

## Examples

```tsx
<PromptField
  label="Your question"
  hint="AI writes the answers from our help pages. It can get things wrong."
  error={error}
  value={question}
  onValueChange={setQuestion}
  onSend={ask}
  working={status === 'writing'}
  onStop={stop}
/>
```

```html
<div class="pl-field">
  <label class="pl-field__label" for="question">Your question</label>
  <p class="pl-field__hint" id="question-hint">
    AI writes the answers, and it can get things wrong.
  </p>
  <div class="pl-prompt-field">
    <textarea
      class="pl-prompt-field__input"
      id="question"
      name="question"
      rows="1"
      autocomplete="off"
      enterkeyhint="send"
      aria-describedby="question-hint"
    ></textarea>
    <span class="pl-prompt-field__mark" aria-hidden="true">
      <span class="pl-ai-label pl-prompt-field__letters">AI</span>
    </span>
    <button class="pl-prompt-field__send" type="submit" aria-label="Send question">
      <!-- The send icon, from dist/icons.svg -->
    </button>
  </div>
</div>
```

In plain HTML, put it in a form. The button sends it, but Enter starts a new line unless you add a script.
