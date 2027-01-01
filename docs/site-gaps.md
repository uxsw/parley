# What the website found missing in Parley

A log of what Parley couldn't do while building its [website](site-brief.md). It's how ideas from the site
get back into the system:

1. Build it on the site first, in the site's own CSS (`www/src/styles/`), and add a row here.
2. When it comes up again, add one to **Times** and say where.
3. At two, consider a [proposal](proposals.md). Some things should stay one-offs, so "no" is a fine answer.
4. When it's settled, fill in **Outcome**. If Parley gained it, delete the site's version.

| Gap | Where it came up | Times | What the site did instead | Outcome |
| --- | --- | --- | --- | --- |
| A page container: a readable width, centred, with space around it | The first plain page. The search page has its own too | 3 | `.site-width`, and `.site-page` for one readable column, now deleted | Parley has [Container](../src/components/Container/Container.guidance.md) |
| Long-form text: spacing between paragraphs, headings, lists, quotations and pictures. Parley's text has no margins | The article layout. Storybook's article specimen has its own too | 2 | `.site-text` | Open |
| "On this page": a list of links to a page's sections | The article layout, and the same specimen | 2 | `.site-article__contents` | Open |
| A plain table, with a scrolling box around it for small screens | The article layout, and one of the screens an AI built for the [inspection page](../www/src/pages/inspection.astro) | 2 | `.site-text__table`, now deleted | Parley has [Table](../src/components/Table/Table.guidance.md) |
| A site header: logo, links in a row, and a menu on small screens | Every page, and the Dashboard example | 2 | `.site-header`, now deleted | Parley has a Header [recipe](recipes.md) |
| A link without an underline, for rows of navigation, and a way to mark the current page | The header, and the Dashboard example | 2 | `.site-header__link`, now deleted | Link has `variant="nav"` |
| A site footer | Every page, and the Article example | 2 | `.site-footer`, now deleted | Parley has a Footer [recipe](recipes.md) |
| A "Skip to content" link | Every page | 1 | `.site-skip`, now deleted | Part of Header |
| Display headings: larger and tighter than the content scale's biggest size, for the top of a page | The home page | 1 | Its own sizes in `.site-hero` and `.site-band`, now deleted | Not needed. The content scale's `5xl` and `3xl` were enough |
| A split layout: two unequal columns, one on small screens | The home page, the article layout, the inspection page, and the fair test's expense forms | 4 | `halves` in `_home.scss`, `.site-article`, `.site-inspection`, `.site-pair` | Open |
| Equal columns, as many as fit | The home page, and in the playground and Storybook examples | 4 | Four sets of rules, now deleted | Parley has [Grid](../src/components/Grid/Grid.guidance.md) |
| An example with a caption below, in a grid with more space between its rows | The home page, twice | 2 | `.site-library`, `.site-details`, now deleted | Parley has a Showcase [recipe](recipes.md) |
| Colour swatches to choose from | The home page's colour picker | 1 | `.site-feathers` | Open |
| An accordion: rows that open to show more. Tabs hide all but one, and people want several open to compare them | The inspection page's ten stations | 1 | Its own rows on `<details>`, now deleted | Parley has [Accordion](../src/components/Accordion/Accordion.guidance.md) |
| A status: a coloured dot with a word, such as Healthy. Alert is a whole message, and AiLabel only means AI | The inspection page, the Dashboard example, and six of the nine screens in the [fair test](../tests/fair-test/RESULTS.md) | 3 | `.site-stations__light`, with the feedback `solid` and `border` colours, which no component uses yet | Open |
| A score out of ten, or a simple bar chart. Parley has the colours for charts (`color.data`), but nothing that draws one | The inspection page, twice | 2 | `.site-scorecard`, `.site-history` | Open |
| A very large figure with a few words beside it. The biggest text size is for page titles | The inspection page's total, the five facts on the home page, and the fair test's help requests | 3 | `.site-scorecard__total`, at twice `5xl`, and `.site-facts` | Open |
| Names with details beside them, such as facts about something, stacked on a phone | The inspection page's method, the accessibility checks on the [Evidence page](../www/src/pages/evidence.astro), and "Where it's at" on the home page | 3 | `.site-method`, on a plain `<dl>` | Open |
| Numbered steps: a number, a heading and a few words, in a row. Grid takes the numbers off an ordered list | Table's story on the home page | 1 | `.site-steps`, on a Grid | Open. On the [roadmap](roadmap.md) with the recipes |
| Header's links wrap onto two lines when the window is between 960 and 1,090px. It becomes a menu at `md` (60rem) or `lg` (80rem), and nothing in between | Every page, even with four links and three places | 1 | Nothing yet | Open |
| A block of code or file text. Parley has the typeface (`font-family.mono`) and sets it on `code` and `pre`, but gives a block no size, spacing or background | The article layout, and three quotes from Parley's files on the home page | 2 | `.site-text > pre`, `.site-reply__file`, `.site-quote` | Open |
| A Table in a page built ahead of time is a Tab stop until its code starts, then stops being one if it all fits. Anyone on it at that moment loses their place | The verdicts on the home page | 1 | The table's code starts as soon as the page loads (`client:load`), which makes it unlikely | Open. A fix in Table could wait until focus has moved on |
