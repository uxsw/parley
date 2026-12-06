# Pilotlight mark

**Ignition:** a ring with a gap, and the spark sitting in it. The moment before something lights.
Chosen in December 2026 from the logo exploration canvas
(https://claude.ai/artifact/M7CAKxwzSrUzGuuK7vSsAq), after letter-based marks (P, PL) read too
much like parking signs.

## Files

| File                          | Use                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `pilotlight-mark.svg`         | The mark, ember and ink, on light backgrounds. 32px and up.                                                   |
| `pilotlight-mark-on-dark.svg` | The mark on dark backgrounds: paper ring, brighter ember spark.                                               |
| `pilotlight-mark-small.svg`   | The heavy cut for 16–24px, where the base ring gets too thin.                                                 |
| `favicon.svg`                 | The heavy cut, switching to the dark colours in a dark browser theme. Served by Storybook and the playground. |

## Construction

- **Grid:** 64 × 64, centred on 32, 32.
- **Ring:** radius 20 to the centre of an 8 stroke (16 inside, 24 outside), round ends.
- **Gap:** 80°, centred at 45° up and to the right.
- **Spark:** radius 5, on the ring line, in the middle of the gap.
- **Heavy cut (small sizes):** 11 stroke, 90° gap, spark radius 6.5.
- **Clear space:** half the ring's width (8 units) on every side.
- **Smallest size:** 16px, heavy cut only.

## Colour

Ember is only ever the spark. Colours are the primitive palette's values:

| Background          | Ring                    | Spark                 |
| ------------------- | ----------------------- | --------------------- |
| Light (white, page) | `neutral-950` `#1c1916` | `brand-600` `#c43d17` |
| Dark (ink)          | `neutral-50` `#f3f0ee`  | `brand-500` `#dd5d2a` |
| Ember               | white                   | `neutral-950`         |
| One colour          | any                     | same as the ring      |

These are fixed asset files, not Pilotlight CSS, so the hex values are written in directly. If
the brand palette changes, update them by hand.

## Not done yet

- **Lockup with the name.** "Pilotlight" in IBM Plex Sans SemiBold, mark about 1.4 × the type
  size (a 48px mark with 34px type). It needs the type outlined in Figma before it can be a file here.
- **Figma component** for the mark, and a PNG app icon if one is ever needed.
