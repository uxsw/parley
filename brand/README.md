# Parley mark

**Parrot:** a macaw's head split down the middle. On the left, the hood of the head with the bare
face cut out of it and a ringed eye; on the right, the beak, with the mouth cut out between the
upper and lower beak. One vertical seam holds it together. Parrots talk back, and so does Parley.

Drawn by John Cowen in Figma in December 2026, after rounds of outline and solid explorations,
to replace the Ignition mark (a ring and a spark) after the rename.

## Files

| File                      | Use                                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `parley-mark.svg`         | One colour, ink, on light backgrounds. 32px and up.                                                                     |
| `parley-mark-colour.svg`  | Ink head and eye, ember beak, on light backgrounds.                                                                     |
| `parley-mark-on-dark.svg` | Paper head and eye, brighter ember beak, on dark backgrounds.                                                           |
| `parley-mark-small.svg`   | The small cut for 16–24px: a heavier hood and a solid eye.                                                              |
| `parley-mark-inline.svg`  | For pasting into HTML: each part takes `currentColor` or its own CSS variable.                                          |
| `parley-wordmark.svg`     | The name, in ink, on light backgrounds. Small sizes only. See Wordmark below.                                           |
| `favicon.svg`             | The small cut in colour, switching to the dark colours in a dark browser theme. Served by Storybook and the playground. |
| `parley-mark.txt`         | The mark in ASCII, large and small, rendered from the SVGs, for READMEs, terminals and code comments.                   |

Every file of the mark is plain outlines with three layers, `head`, `eye` and `beak`, so each opens in Figma
ready to edit. The face and the mouth are holes, so the background shows through them.

## Wordmark

"Parley" set in Pacifico and turned into outlines, from John's drawing in Figma (December 2026). It is
the only place a script face appears, so the font itself is never loaded. Keep it small, about the
size of a line of navigation, and use Geist wherever the name is part of a sentence or heading. On
other backgrounds, paste the path inline and give it `currentColor`, as the website's [404 page](https://github.com/uxsw/parley-web/blob/main/src/pages/404.astro) does.

## Construction

- **Artboard:** 160 × 160, the mark 146.5 × 150 in the middle of it. Facing right.
- **Seam:** a vertical line at x 89.95 (83.2 in the original drawing). The hood is left of it,
  the beak right of it, and the face and mouth both meet it.
- **Hood:** a rounded crown sweeping down to a flat base, with the face cut out. The face runs
  from the top of the seam round to 22.5 units above the base.
- **Eye:** a ring, radius 12, with a pupil hole of radius 7.36 set slightly up and back from its
  centre.
- **Beak:** the upper beak hooks down to a point beside the mouth; the lower beak sits under the
  mouth cut and closes on the seam.
- **Small cut (16–24px):** the face is trimmed by a copy of itself moved 14 right and 9 down, which
  thickens the crown and back of the hood so they survive at 16px. The eye is solid.
- **Clear space:** 8 units on every side of the mark.
- **Smallest size:** 16px, small cut only.

Changes from the original drawing: the face curve now meets the seam exactly at the top (it
stopped 1.7 units short, leaving a sliver), the base is straight, and the eye is two true circles.

## Colour

The beak is the part that talks, so it is the part that takes ember. Colours are the primitive
palette's values:

| Background          | Head and eye            | Beak                  |
| ------------------- | ----------------------- | --------------------- |
| Light (white, page) | `neutral-950` `#1c1916` | `brand-600` `#c43d17` |
| Dark (ink)          | `neutral-50` `#f3f0ee`  | `brand-500` `#dd5d2a` |
| Ember               | white                   | white                 |
| One colour          | any, ember included     | same as the head      |

These are fixed asset files, not Parley CSS, so the hex values are written in directly. If
the brand palette changes, update them by hand.

## Variations

IBM draws its bee many ways and it stays the bee. The parrot is meant to stretch the same way.
What makes it the parrot, and stays:

1. The vertical seam, with the head on one side and the beak on the other.
2. The bare face and the mouth as cut-outs.
3. The ringed eye.
4. It faces right.

Anything else can change: a colour per part (macaw reds, blues and yellows for a playful
version), how it is rendered (ASCII, pixels, cut paper, embroidery), and what the parts are
made of. `parley-mark-inline.svg` exposes the parts for this: set `color` for one colour, and
`--mark-head`, `--mark-beak` and `--mark-eye` for a colour per part.

## Not done yet

- **Whole parrot** as a brand file. There is a first one on the website's 404 page
  ([in the website's repo](https://github.com/uxsw/parley-web/blob/main/src/pages/404.astro)), in blue-and-gold macaw colours: the mark is its head, unchanged, and the seam
  runs on down the body. It is drawn for that page, so it isn't a file here yet.
- **Lockup with the name.** The mark and the wordmark sit side by side in Storybook and on the live
  site's pages, but there isn't a single file of the two together.
- **Figma component** for the mark, and a PNG app icon if one is ever needed.
