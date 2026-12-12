---
name: Dialog
status: alpha
summary: A modal window for a short, focused task or decision that needs an answer before carrying on.
css: pl-dialog
react: Dialog
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=36-334
---

## When to use

- To confirm something with consequences, such as deleting.
- For a short task that belongs to the current page, such as renaming a file.
- To warn that something is about to happen, such as a session timing out.

## When not to use

- For long or complex tasks. Use a page.
- For information people may want to keep reading alongside the page.
- To show something people didn't ask for, such as a newsletter prompt.

## Content

- The title asks the question or names the task: "Delete this draft?", "Rename file".
- Explain consequences briefly in the body.
- Button labels say what they do ("Delete draft"), not "Yes" or "OK". Put the main action first.
- If the dialog confirms something destructive, use `variant="danger"` for that button and name the
  safe choice too ("Keep draft"). The button that opens the dialog stays `secondary` or `tertiary`.
  See Destructive actions in Button.
- Put `autoFocus` on that safe choice (`autofocus` in HTML), so pressing Enter straight away doesn't
  destroy anything. The main action still comes first in the row.

## Accessibility

- A native `<dialog>` opened with `showModal()`: focus moves into it, the page behind is inert,
  Escape closes it, and focus returns to the button that opened it.
- Focus starts on the element with `autoFocus`: the safe choice when confirming something
  destructive, or the first field in a form. Without one it starts on the first control, which is
  the close button in React.
- The title is the dialog's accessible name.
- The close button is labelled for screen readers (`closeLabel`, default "Close").
- Set `closeOnBackdrop={false}` when a stray click could lose what someone typed.
- The page behind doesn't scroll while the dialog is open.

## Plain HTML

Use the same markup and open it with `dialog.showModal()`, or without JavaScript with
`<button commandfor="my-dialog" command="show-modal">` in browsers that support invoker commands.
A form with `method="dialog"` inside closes it on submit.

## Examples

```tsx
const [open, setOpen] = useState(false);

<Button variant="secondary" onClick={() => setOpen(true)}>Delete draft</Button>
<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Delete this draft?"
  footer={
    <Stack direction="row" gap={3}>
      <Button variant="danger" onClick={deleteDraft}>Delete draft</Button>
      <Button variant="secondary" autoFocus onClick={() => setOpen(false)}>Keep draft</Button>
    </Stack>
  }
>
  <p>You can’t undo this.</p>
</Dialog>
```

```html
<dialog
  class="pl-dialog"
  id="delete-draft"
  aria-labelledby="delete-draft-title"
  data-surface="default"
>
  <div class="pl-dialog__inner">
    <div class="pl-dialog__header">
      <h2 class="pl-dialog__title" id="delete-draft-title">Delete this draft?</h2>
    </div>
    <div class="pl-dialog__body"><p>You can’t undo this.</p></div>
    <form method="dialog" class="pl-dialog__footer pl-stack pl-stack--row pl-stack--gap-3">
      <button class="pl-button pl-button--danger" value="delete">Delete draft</button>
      <button class="pl-button pl-button--secondary" value="cancel" autofocus>Keep draft</button>
    </form>
  </div>
</dialog>
```
