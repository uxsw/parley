# Illustration

**Status: first version, 2 January 2027.** How to draw pictures that look like Parley's. The style comes from the wall of
components on the [website's](https://github.com/uxsw/parley-web) home page, and was worked out further while exploring pictures
for its key figures. Change a rule when it makes a picture worse, and say so here.

Use it for small pictures that support words: beside a figure, at the top of a card, in an empty state. It isn't for icons, which
come from the icon set, or for charts people read values from.

## Two kinds of picture

**Counted.** The picture is the number. Draw one mark for each thing, or a bar for each part, from the real data. Use this whenever
there's something to count.

![52 dots by day, 28 tiles, 809 points, six lookups and ten scores](illustrations/counted.svg)

**Symbols.** The picture is the thing. Use these only when there's nothing to count.

![A log, parts, a matching pair, a conversation and a score](illustrations/symbols.svg)

Both files can be opened and copied from. The figures in them are from the day they were drawn.

## Drawing

- **Draw the thing itself.** A log looks like a log, and a switch like a switch. Avoid metaphors such as rockets and light bulbs.
- **No parrot.** It belongs to the mark and a few small moments. See "The parrot's role" in the
  [design foundations](design-foundations.md).
- **Three shapes:** blocks, circles, and one deep curve. The curve is always at the top-end corner, like the beak, and is never on a circle.
- **Flat.** No outlines around shapes, no shadows, no gradients, no texture. A line is fine when it is the thing, such as a tick or a
  connection.
- **Few parts.** About three to six shapes in a symbol, large in the frame. It should still read at 64px.
- **An eye means something is live or looking.** One at most.
- **No words in the picture.** The words beside it do that job.

## Colour

Choose a set, never single colours. Each has a ground, a main colour, a quiet one for what recedes, and one that picks something out.
White can be used in all of them.

| Set | Ground | Main | Quiet | Pick |
| --- | --- | --- | --- | --- |
| **Night** | `petrol.900` | `petrol.300` | `petrol.600` | `amber.300` |
| **Blush** | `brand.200` | `petrol.800` | `brand.300` | `brand.600` |
| **Sun** | `amber.300` | `petrol.800` | `amber.400` | `brand.600` |
| **Sea** | `petrol.500` | `petrol.900` | `petrol.300` | `amber.300` |
| **Sky** | `petrol.100` | `petrol.600` | `petrol.300` | `brand.600` |

- **Neighbours differ** in a row on a creative page. In a product, use one set for the whole row, usually Sky: the numbers matter more
  than the mood.
- **Pick something out only if it means something,** such as the newest or the one in question.
- **Colour stays in the picture.** The words and figures beside it keep the surface's own colours.
- **Some colours are taken.** Damson means AI, and red means danger. Green stays out as well: beside a number it reads as "good". The
  wall uses green once, where there's no number.
- **Inside a picture, ember and petrol are only colours.** Everywhere else, ember still acts and petrol still marks what is chosen.

## Keeping it honest

- A counted picture uses real data and the right number of marks. If the number on the page can change, build the picture from the
  same source, so the two can't disagree.
- Never invent a trend to have something to draw.

## Accessibility

- The words say everything the picture does, so hide the picture from screen readers (`aria-hidden="true"`). If it says something the
  words don't, add that to the words.
- Never rely on colour alone to make the point.
- If it moves, it follows the motion rules in the [design foundations](design-foundations.md): once, for a reason, and still with reduced motion.

## Where pictures live

With the page or product that shows them. Parley has the rules and these examples, and no library of pictures: each one belongs to its
content. The colours are Parley's primitives, which a project's own pictures may use directly. Parley's components may not, so a component
only leaves a space for a picture.

## Still open

- **Amber as a ground.** It's also the colour of warnings. As a flat, bright block it reads as a picture, but it hasn't been tested with people.
- **Colour sets as tokens.** They're a table for now. They would become tokens if something in Parley itself needs them.
