# What the website found missing in Parley

A log of what Parley couldn't do while building its [website](site-brief.md). It's how ideas from the site
get back into the system:

1. Build it on the site first, in the site's own CSS (`www/src/styles/`), and add a row here.
2. When it comes up again, add one to **Times** and say where.
3. At two, consider a [proposal](proposals.md). Some things should stay one-offs, so "no" is a fine answer.
4. When it's settled, fill in **Outcome**. If Parley gained it, delete the site's version.

| Gap | Where it came up | Times | What the site did instead | Outcome |
| --- | --- | --- | --- | --- |
| A page container: a readable width, centred, with space around it | The first plain page. The search page has its own too | 3 | `.site-width`, and `.site-page` for one readable column | Partly: Header and Footer share a width (`src/recipes/_page.scss`). A container for the rest is on the [roadmap](roadmap.md) |
| Long-form text: spacing between paragraphs, headings, lists, quotations and pictures. Parley's text has no margins | The article layout. Storybook's article specimen has its own too | 2 | `.site-text` | Open |
| "On this page": a list of links to a page's sections | The article layout, and the same specimen | 2 | `.site-article__contents` | Open |
| A plain table, with a scrolling box around it for small screens | The article layout | 1 | `.site-text__table` | Open |
| A site header: logo, links in a row, and a menu on small screens | Every page, and the Dashboard example | 2 | `.site-header`, now deleted | Parley has a Header [recipe](recipes.md) |
| A link without an underline, for rows of navigation, and a way to mark the current page | The header, and the Dashboard example | 2 | `.site-header__link`, now deleted | Link has `variant="nav"` |
| A site footer | Every page, and the Article example | 2 | `.site-footer`, now deleted | Parley has a Footer [recipe](recipes.md) |
| A "Skip to content" link | Every page | 1 | `.site-skip`, now deleted | Part of Header |
| Display headings: larger and tighter than the content scale's biggest size, for the top of a page | The home page | 1 | Its own sizes in `.site-hero` and `.site-band`, now deleted | Not needed. The content scale's `5xl` and `3xl` were enough |
| A split layout: two unequal columns, one on small screens | The home page and the article layout | 2 | `halves` in `_home.scss`, `.site-article` | Open |
| Equal columns, as many as fit | The home page, and in the playground and Storybook examples | 4 | Four sets of rules, now deleted | Parley has [Grid](../src/components/Grid/Grid.guidance.md) |
| An example with a caption below, in a grid with more space between its rows | The home page, twice | 2 | `.site-library`, `.site-details`, now deleted | Parley has a Showcase [recipe](recipes.md) |
| Colour swatches to choose from | The home page's colour picker | 1 | `.site-feathers` | Open |
