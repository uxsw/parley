---
name: parley-figma-sync
description: Sync design tokens between Parley's Figma file and the code, either way. Use when someone changed variables in Figma and wants them in code, when Figma is behind the code, or to check whether the two match.
---

# Sync tokens between Figma and code

`scripts/figma-sync.js` works out what changed and on which side. You run its scripts in Figma and
make the changes the person agrees to. Explain choices in plain words: the person may be a designer
who doesn't read code.

Needs a Figma connection that can write (`use_figma`). If there isn't one, say so and stop: the
person can connect Figma in their Claude settings. Follow the Figma connection's own instructions
before calling `use_figma`.

The file key is `file` in `figma/synced.<theme>.json`. If that file doesn't exist, ask for the
Figma file's URL. The theme is `defaultTheme` in `parley.config.json`; for another, add
`--theme=<name>` to every command.

## 1. Compare

1. `git status`: if `/tokens` or `figma/` has uncommitted changes, ask whether they belong in the
   sync. Run `npm run tokens && npm run figma:tokens -- <theme>` so the code side is current.
2. `npm run --silent figma:sync -- read` prints a script. Run it in Figma exactly as printed. It
   only reads.
3. Save everything it returns as a JSON file outside the repo. Never shorten it or fill gaps: if
   the result was cut off, stop and say so.
4. `npm run --silent figma:sync -- compare <read.json>`.

Show the person what changed on each side, in words with the old and new values. If everything
matches, say so and stop. Otherwise ask which changes to copy, and settle anything marked as
changed in both or needing a decision. Don't choose a side of a conflict yourself.

## 2. Figma → code

1. Work on a branch, not `main`.
2. `npm run --silent figma:sync -- pull <read.json>`, with variable names after it to take only
   some. Naming a conflict takes Figma's value.
3. `npm run tokens`. It fails if a change breaks contrast or a layer rule. Never lower the target or
   edit a generated file to get past it: tell the person which pairing failed and its ratio, and
   suggest the nearest shade that passes. If they choose another value, change it in both places.
4. If a colour on the default surface changed, ask whether subtle, inverse and brand should change
   too. Figma doesn't have them.
5. `npm run figma:tokens -- <theme>`, then `npm run lint` and `npm test`.

New, renamed and deleted variables are never copied automatically, because their names are in the
CSS. Treat them as a code change: agree it, make it by hand, then push.

## 3. Code → Figma

Best done from `main`, or just before merging, so Figma never shows a change that was rejected.

1. `npm run --silent figma:sync -- push <read.json>` prints a script, and any warnings. Names after
   it work as in `pull`. Naming a conflict takes the code's value, and naming a change made in
   Figma undoes it there.
2. Save a Figma version first ("Before token sync, <date>"), then run the script exactly as printed.
   If it returns `stopped`, nothing was changed: read again and start over.
3. Variables removed from code are left in Figma. Deleting them is permanent, so list them and ask.
   Only after a yes, push again with `--delete`. It refuses if anything still uses them.
4. Look at a page that uses the changed variables. New variables aren't applied to any component:
   say which drawings need them.

## 4. Record

1. Read again (step 1.2 and 1.3) and `compare`. Only the changes the person left out should remain.
2. `npm run --silent figma:sync -- record <read.json>` (add `--file=<key>` the first time). It
   updates `figma/synced.<theme>.json`, which belongs in the same commit as the token changes.
3. Say what was copied, what was left, and that nothing is committed until they ask.
