---
title: Visual direction
component: new
status: exploring
question: Should Parley have more character, with coloured pages, a serif for headings, and a quiet end for dashboards?
figma: Not drawn in Figma yet (made in code first, from John's December 2026 references)
author: John Cowen
opened: 2026-12-19
---

## Why

Parley's components have character, but its pages don't: a distinctive button sits on an almost empty
off-white page. John wants a system that is more personal and more fun to use, and is less sold on
Bricolage Grotesque for headings.

The references were AI Design Guide, 02ui, Anthropic, Claude Conjectures, the Guardian and John's
own Plotted. They share a calm frame with one loud thing in it, thin rules, and flat colour over
whole areas. Four of the six use a serif.

One thing to avoid: an elegant serif on warm off-white with burnt orange is the most common look of
AI-made pages. So the serifs here are sturdy ones, and the loud pages are led by the parrot's blue and
yellow, not by cream.

## What changes

- **The seam becomes a layout.** One vertical line splits the page into a wide and a narrow side, and
  swaps sides further down. In the hero it is also the seam of the mark.
- **Three coloured surfaces:** sky, gold and leaf, from the macaw on the 404 page. Components work on
  them unchanged, because they redefine the same colours as the four surfaces Parley has.
- **A grid for stories.** A narrow column names the section. Beside it, stories sit one, two or four
  across, and their headlines shrink with the room they have. From the Guardian.
- **Three volumes.** Loud for showpieces, spoken for reading, quiet for work. The Dashboard story is
  the quiet end.
- **Fewer beaks.** Status tags and chart bars lose theirs, so the beak means "this is speaking" again.
- **A serif for headings**, in three pairings beside today's:

| Headings            | Text              | For                                                              | Against                                                              |
| ------------------- | ----------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| Young Serif         | IBM Plex Sans     | Deep, chunky curves like the beak. The most character.           | One weight. Its numbers dip below the line, so it can't set figures. |
| Besley              | Libre Franklin    | Round ball endings, like the eye. Several weights, even numbers. | Wider, and closer to a Victorian poster.                             |
| Eczar               | Schibsted Grotesk | Sharp and sturdy, the closest to a newspaper. Several weights.   | The heaviest. Less friendly.                                         |
| Bricolage Grotesque | IBM Plex Sans     | What Parley has now.                                             | Close to Plex in structure, so the two don't contrast much.          |

## Open questions

- Which pairing? Plex Sans also works with Besley and Eczar, so the text face can be decided apart.
- Should ember stay the main button on sky, gold and leaf? White on ember passes for text, but the
  button's edge stands out less from a coloured surface than from white.
- Does a seam layout belong in Parley as a recipe, or only on showpiece pages?
- Alert titles and dashboard figures are set in the sans but take the heading weight. A heading face
  with one weight needs those separated. The trial patches this.
- Which of this does Plotted need, if it moves to Parley?

## To promote

This is a direction, not one component, so it would be promoted in parts:

1. Update `docs/design-foundations.md`: the purpose, the references, the three volumes and the beak.
2. Change `font-family.heading` (and `sans`, if it changes), and give sans titles their own weight token.
3. Add `surface-sky.json`, `surface-gold.json` and `surface-leaf.json` in `tokens/semantic`, with the
   contrast pairs checked, and add them to the surface tests.
4. Remove the beak from status tags and chart bars in the specimens.
5. Take the seam and the story grid into the recipes job on the roadmap.
6. Remove the fonts that weren't chosen from `package.json`, and update Figma.
