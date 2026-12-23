---
name: Menu
status: alpha
summary: A short list of actions that opens from a button. Choosing one does it straight away and closes the menu.
css: pl-menu
react: Menu
figma: https://www.figma.com/design/HK3beo1178bsWkKuC4T1Hy/Parley?node-id=138-634
---

## When to use

- For several actions on one thing, such as Rename, Duplicate and Archive on a project, when showing them
  all as buttons would crowd the page.
- For the actions on each row of a table or list, opened from an icon button.
- For an account button that leads to a profile, settings and signing out.

## When not to use

- For answering a question or setting a value. Use a Select or a RadioGroup: a menu does things, and
  doesn't remember a choice.
- For two or three actions with room to show them. Use a row of Buttons, which people can see without opening
  anything.
- For the most important action on the page. Keep it out as a primary Button.
- For the pages of a site. Use a list of Links in a `<nav>`.
- For a long list, or one people need to search. Submenus, ticked items, keyboard shortcut hints and
  right-click menus aren't built either.

## The button

- Pass a Button as `trigger`. Say what the actions are for, such as "Actions" or a person's name, and add
  `<Icon name="chevron-down" />` as its `iconEnd`, to show that it opens something.
- With no room for words, use `<Icon name="more" />` alone, with an `aria-label` that names the thing it acts
  on: "More actions for Annual report", not "More".
- Use `secondary` or `tertiary`. The button keeps its hover colour while its menu is open.
- Use `align="end"` when the button is at the end of a row, so the menu opens inwards.

## Items

- Start each label with a verb, and keep it to one to three words: "Rename", "Archive". Labels don't
  wrap unless they have to.
- Put the most used first, and keep the whole menu under about ten items.
- Group items that belong together with `{ items: [...] }`. A line separates each group from the next.
- Give every item an icon, or none of them.
- Use `href` for an item that goes to a page, so people can open it in a new tab. Use `onSelect` for
  everything else.
- Leave out actions people can't use. If one has to stay visible, use `disabled` and explain why nearby.

## Destructive actions

- Use `variant="danger"` for an item that deletes or destroys something. Its label is red. Put it in a group of its
  own, at the end, so it isn't pressed by accident or marked by colour alone.
- Name what goes: "Delete project", not "Delete".
- Ask before anything that can't be undone: open a Dialog from `onSelect`. Focus returns to the menu's button when
  the dialog closes.

## Size

- `md` (36px items) is the default. Use `sm` (28px) with a small button in dense places, such as a table.
- On a touchscreen, items are 44px tall at both sizes.
- Labels wrap at 24rem, and a menu taller than about eight items scrolls.

## Plain HTML

React only. A menu's keyboard behaviour needs JavaScript. In plain HTML, show the actions as buttons.

## Accessibility

- Follows the WAI-ARIA menu button pattern. The menu takes its name from the button, so the button needs a
  clear label.
- Enter, Space and Down open the menu on its first item. Up and Down move through the items, going round at each
  end. Home and End go to the first and last. Typing a letter goes to the next item that starts with it.
- Enter and Space choose an item. Escape closes the menu. Both return focus to the button.
- Tab closes the menu and moves on to whatever comes after the button.
- The arrow keys skip disabled items, so a keyboard user may not know they are there.
- While the menu is open, the page behind can't be scrolled or pressed. A press outside closes the menu.
- Not yet tested by a person with a screen reader. Check it with VoiceOver and NVDA before relying on it.

## Examples

```tsx
<Menu
  trigger={
    <Button variant="secondary" iconEnd={<Icon name="chevron-down" />}>
      Actions
    </Button>
  }
  items={[
    {
      items: [
        { label: 'Rename', onSelect: rename },
        { label: 'Duplicate', onSelect: duplicate },
      ],
    },
    // Opens a Dialog that asks first
    { items: [{ label: 'Delete project', variant: 'danger', onSelect: askToDelete }] },
  ]}
/>
```

```tsx
// At the end of a table row
<Menu
  size="sm"
  align="end"
  trigger={
    <Button
      variant="tertiary"
      size="sm"
      iconStart={<Icon name="more" />}
      aria-label={`More actions for ${file.name}`}
    />
  }
  items={[
    { label: 'View history', href: `/files/${file.id}/history` },
    { label: 'Archive', onSelect: () => archive(file.id) },
  ]}
/>
```
