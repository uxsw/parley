# Recipes

A recipe is an approved way of putting components together, such as a page's header or footer. Use one before
arranging components yourself. The same problem then gets the same answer everywhere.

This is a first version, settled while building Header and Footer in December 2026. Expect it to change as
more are added.

## A component or a recipe?

| | Component | Recipe |
| --- | --- | --- |
| **Its job** | One thing, such as a link or a button | One part of a page, such as its header |
| **Made from** | HTML | Parley's components |
| **How it looks** | Has its own tokens | Has none. Its parts bring theirs |
| **What it decides** | How it looks and behaves | What goes in, in what order, how much, and what happens on small screens |
| **Lives in** | `src/components/` | `src/recipes/` |

**The test:** if a recipe needs a colour, size or state that none of its parts has, a component is missing
something. Fix it there. Header needed links without an underline, so Link gained `variant="nav"`, and
other navigation can now use it too.

## When something should become a recipe

- It's needed in at least two places that already exist. Don't invent one in case it's useful.
- Getting it wrong would hurt people, such as a menu that can't be used by keyboard, or would look careless.
- Its rules can be written down. If every use is different, leave it as a one-off.

Animated showpieces and page illustrations stay as one-offs.

## What each one has

The same parts as a component, without a token file:

1. `<Name>.tsx`: a React component made from Parley's components, exported from `src/index.ts`.
2. `_<name>.scss`: only where things go. It uses the shared spacing (`fd.`) and the surface's own colours
   (`sem.`), in the `pl.recipes` layer. That comes after `pl.components`, so a recipe can place its parts.
3. `<Name>.stories.tsx`: each arrangement, a narrow space, and every surface.
4. `<Name>.guidance.md`: the sections components have, plus **What it's made of** and **Content**, which say
   what goes in and how much.
5. `<Name>.mdx`: its page in Storybook.
6. A keyboard test, a prompt test, and a Figma component made from copies of Parley's own.

Build one in the same order as a component, with `/parley-component`. That includes checking it against the Modern Web
Guidance.

`npm run parity` checks these, that it's built from Parley's components, and that it has no tokens of its own.

## Recipes so far

- **Header:** a logo, the main links and a few controls.
- **Footer:** who it belongs to, and the links people look for last.
- **Showcase:** things to look at or try, each with a heading and a few words below.
