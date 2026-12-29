# Parley website: the first slice

**Status: started, and at the main address since 29 December 2026.** Written 24 December 2026, from the approved [brief](site-brief.md). Steps 1 to 3 are done, and the home page (step 6) has a first version, built early so there's one real page to improve.

Three pages: the home page, the Button page and an article about the beak. They test the setup, the look
and the writing before we commit to the rest of the site.

## What we tried first

A throwaway copy of Parley, built with Astro 7.5 on 24 December 2026, to check the brief's main choice.

- **It works.** One page file made a page for each of the 18 components from their guidance, and all 20
  pages in the test built in about two seconds.
- **Static pages load no JavaScript.** Button, Card, Alert, Link and Stack came out as plain HTML.
- **Live components work.** A dialog, a select and tabs ran in Chromium with no errors. They cost about
  100KB of compressed JavaScript, so only pages with live examples should load it.
- **One guidance file needs a small fix.** Alert's `summary` has a colon in it, which Astro can't read.
- **Code blocks bring their own colours**, so they need Parley's instead, checked for contrast.
- **Astro needs Node 22.23.4 or later**, so Parley now asks for that too. The project's own setting is Node 24.

Vercel's build settings are in `vercel.json`. They replace the ones on its website.

## Where it lives

- **Code:** a new folder, `www/`. The search and 404 pages stay in `site/` for now and move over later.
- **Address, now:** the website is at `parley.johncowen.co.uk` and Storybook at `/storybook/`. Old links to
  Storybook and `/next/` redirect. Search and the MCP server didn't move. `npm run build:live` builds it all.
- **Address, until 29 December 2026:** `parley.johncowen.co.uk/next/`, not linked from anywhere, and with search engines asked not to list
  it. Storybook, search and the MCP server stay where they are.
- **Why not a separate branch until it's finished:** each step can be merged and seen live, on a real phone,
  without a branch that drifts from `main`. When the slice is approved, changing one setting moves the site to the
  main address.

## Steps

Each step is its own pull request, except step 2, which is a design choice.

### 1. Set up the site

- Add Astro in `www/`, with one plain page, published at `/next/`.
- Add commands to run and build it, and include it in linting, type checks and the build on GitHub.
- Test every page for accessibility faults and broken links on each push.
- Fix Alert's summary, keeping its wording as close as possible.
- Start the log of gaps, `docs/site-gaps.md`: what Parley couldn't do, where it came up, how many times,
  and what the site did instead.

**Done when:** a plain page is live at `/next/`, and nothing at the main address has changed.

### 2. Choose a visual direction

- Sketch two or three directions for the top of the home page, with its header.
- Judge them against the test questions in [design foundations](design-foundations.md), such as "Could this be
  mistaken for a generic SaaS template?"
- John picks one, or parts of several.

**Done when:** there is one agreed direction. Nothing after this starts until there is.

**Agreed, 24 December 2026:** direction D, "the wall of components", with the parrot as a supporting motif. See
[decisions](decisions.md). It became the home page on the same day, and the other sketches were deleted.

### 3. Build the frame

- The header, footer, page layout and long-form text styles that all three pages share.
- The header links only to pages that exist, plus Storybook, Ask Parley and GitHub.
- Site class names start with `site-`, so they can't be mistaken for Parley's.

**Done when:** the frame works on a phone, by keyboard and at 200% zoom, and its gaps are logged.

**Where it is:** `www/src/layouts/` has `Page.astro`, which every page uses, and `Article.astro`, for reading. The
header's links are in `www/src/site.ts`: add a section there when its first page is built. `/text/` shows every
text style. Delete it once the beak article is built in step 5.

### 4. Build the Button page

- The words come from `Button.guidance.md`, and the props and tokens from the files Parley already generates.
- Live examples: variants, sizes, shapes, loading, and confirming a delete.
- Side navigation on wide screens, code blocks with a copy button, and links to Storybook and Figma.
- Build it so another component needs only its own examples added. Don't publish the other 17 yet.

**Done when:** everything in the guidance is on the page, and nothing was written twice.

### 5. Write and build the beak article

- The story: a parley is a conversation, the corner that marks whose turn it is, and what was tried and
  dropped. The beak came off checkboxes, cards and alerts, which is the interesting part.
- Claude drafts it from the decisions log. John edits it, because it's in John's voice.
- Show it working: at least one live example, such as a field that opens its beak when you type in it.

**Done when:** someone who doesn't know Parley can read it and explain what the beak means.

### 6. Build the home page

- Last, because by then there's something real to show and link to.
- The agreed direction, a plain sentence on what Parley is, and ways into the other two pages.
- Expressive CSS is welcome here. Buttons and other controls still come from Parley.

**Done when:** it passes the one-minute test in the brief with someone who has never seen Parley.

**First version, 24 December 2026.** Still to do: links to the Button page and the article once they
exist, and the one-minute test.

### 7. Review the slice

- A person checks all three pages on a phone, in Safari and Firefox, by keyboard and with a screen reader.
- Read the log, and choose the first idea to take into a [proposal](proposals.md).

## Not in this slice

- The other component pages, Foundations, Patterns, Examples, and Make it yours.
- New Parley components. The site builds its own version first and logs the gap.
- Search within the site. It links to Ask Parley.

## Risks

- **The home page could swallow the time.** Step 2 settles the direction early, and the other two pages don't
  depend on how the home page turns out.
- **Two builds have to fit together.** Vercel publishes one folder, so both are built into it. Step 1
  proves this with a plain page, before any design work.
- **The site could drift into its own design system.** The log is there to show it. If the same gap
  comes up twice, it becomes a proposal.
