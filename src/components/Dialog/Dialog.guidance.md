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

- For long or complex tasks, or anything people might bookmark or go back to. Use a page.
- For information people may want to keep reading alongside the page.
- To say that something has happened, with nothing to decide. Use an Alert.
- To show something people didn't ask for, such as a newsletter prompt.
- From inside another dialog. Close the first one, or make it one task.

## Content

- The title asks the question or names the task: "Delete this draft?", "Rename file". Never "Are you
  sure?", which doesn't say what about.
- Explain consequences briefly in the body. If it takes more than a sentence or two, it may belong on
  the page.
- Button labels say what they do ("Delete draft"), not "Yes" or "OK". Always give people
  a way out beside the main action.
- Don't disable the main action without saying why. Let people press it, then show what's missing.

## Button order

- Buttons sit at the end of the footer: on the right in English. The footer does this for you, so pass
  the buttons on their own, without a Stack.
- The way out comes first and the main action last, in the corner: "Cancel", then "Save changes". This
  is the same whether the main action makes something or removes it: "Keep draft", then "Delete draft".
- The main action is `primary`, or `danger` if it destroys something. The way out is `secondary`.
- Two buttons is usually enough. If you need a third, it's often a sign of two decisions.

## Destructive decisions

- Set `role="alertdialog"` when the decision is hard to undo, such as deleting. Screen readers read the
  message out as it opens, and clicking the backdrop doesn't close it. Escape still does, because
  closing is the safe choice.
- Use `variant="danger"` for the button that confirms, and name the safe choice too ("Keep draft"). The
  button that opens the dialog stays `secondary` or `tertiary`. See Destructive actions in Button.
- Put `autoFocus` on that safe choice (`autofocus` in HTML), so pressing Enter straight away doesn't
  destroy anything.

## Forms

- Put the form in the body and its buttons in `footer`. Give the form an `id` and the submit button the
  same `form`, so the button works and Enter does too.
- Put `autoFocus` on the first field.
- Set `closeOnBackdrop={false}`, so a stray click can't lose what someone typed. If there is a lot to
  lose, check in `onClose` for unsaved changes and ask before setting `open` to false.
- Select and Combobox work inside a dialog. Their lists open above it.

## Saving

- Set `busy` while a request is on its way. Nothing closes the dialog until it's false: not Escape, the
  backdrop or the close button.
- Say so on the button ("Publishing…"), and use `aria-disabled` on the buttons rather than `disabled`,
  so focus isn't lost.
- When it works, close the dialog. When it doesn't, keep it open with an Alert that says why.

## Size and scrolling

- `sm` for a question, `md` for a short form and `lg` when the task needs the room.
- On phones `lg` fills the screen. The others keep a margin, so people can see they haven't left the page.
- When the content is too long for the screen, only the body scrolls. The title, close button and
  actions stay in view.

## Opening and closing

- The page decides. `onClose` is called when someone asks to close the dialog, and it closes once `open`
  is false. `onClose` isn't called when the page closes it, such as after saving.
- Keep the Dialog on the page and change `open`. Removing it skips its closing fade, and focus may not
  return to where it was.

## Accessibility

- A native `<dialog>` opened with `showModal()`: focus moves into it, the page behind is inert,
  Escape closes it, and focus returns to the button that opened it. Don't add a focus trap.
- Focus starts on the element with `autoFocus`: the safe choice when confirming something
  destructive, or the first field in a form. Without one it starts on the first control, which is
  the close button.
- The title is the dialog's accessible name.
- The close button is labelled for screen readers (`closeLabel`, default "Close"). It is 28px, and can be
  tapped in a 36px area on touchscreens.
- A body that scrolls can be reached with Tab and scrolled with the arrow keys.
- In Chrome, Edge and Firefox, scrolling over the dialog doesn't move the page behind. In Safari it still
  can when the dialog itself doesn't scroll.
- With reduced motion the dialog fades, and doesn't rise.

## Plain HTML

Use the markup below and open it with `<button commandfor="delete-draft" command="show-modal">`, or
`dialog.showModal()` in older browsers. A form with `method="dialog"` closes it on submit. Always
include a close button.

- Add `closedby="any"` to close it when the backdrop is clicked. Safari ignores it, and Escape and the
  close button still work.
- For a destructive decision, add `role="alertdialog"`, and `aria-describedby` with the `id` of the body.
- If the body might scroll, add `pl-dialog__body--scrolls`, `tabindex="0"`, `role="group"` and an
  `aria-labelledby` that points at the title.

## Examples

```tsx
const [open, setOpen] = useState(false);

<Button variant="secondary" onClick={() => setOpen(true)}>Delete draft</Button>
<Dialog
  role="alertdialog"
  open={open}
  onClose={() => setOpen(false)}
  title="Delete this draft?"
  footer={
    <>
      <Button variant="secondary" autoFocus onClick={() => setOpen(false)}>Keep draft</Button>
      <Button variant="danger" onClick={deleteDraft}>Delete draft</Button>
    </>
  }
>
  <p>You can’t undo this.</p>
</Dialog>
```

```tsx
<Dialog
  open={open}
  onClose={() => setOpen(false)}
  busy={saving}
  closeOnBackdrop={false}
  title="Rename file"
  footer={
    <>
      <Button variant="secondary" aria-disabled={saving || undefined} onClick={cancel}>
        Cancel
      </Button>
      <Button type="submit" form="rename">
        {saving ? 'Saving…' : 'Save name'}
      </Button>
    </>
  }
>
  <form id="rename" onSubmit={save}>
    <TextInput label="File name" name="name" autoFocus />
  </form>
</Dialog>
```

```html
<button class="pl-button pl-button--secondary" commandfor="delete-draft" command="show-modal">
  Delete draft
</button>
<dialog
  class="pl-dialog"
  id="delete-draft"
  role="alertdialog"
  aria-labelledby="delete-draft-title"
  aria-describedby="delete-draft-body"
  data-surface="default"
>
  <div class="pl-dialog__inner">
    <div class="pl-dialog__header">
      <h2 class="pl-dialog__title" id="delete-draft-title">Delete this draft?</h2>
      <button
        class="pl-button pl-button--tertiary pl-button--sm pl-button--round pl-button--icon-only pl-dialog__close"
        aria-label="Close"
        commandfor="delete-draft"
        command="close"
      >
        <span class="pl-icon" aria-hidden="true"
          ><svg><use href="/icons.svg#pl-icon-close" /></svg
        ></span>
      </button>
    </div>
    <div class="pl-dialog__body" id="delete-draft-body"><p>You can’t undo this.</p></div>
    <form method="dialog" class="pl-dialog__footer">
      <button class="pl-button pl-button--secondary" value="cancel" autofocus>Keep draft</button>
      <button class="pl-button pl-button--danger" value="delete">Delete draft</button>
    </form>
  </div>
</dialog>
```
