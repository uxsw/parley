# Roadmap

What we want to build into Parley next, and why. Started 19 December 2026, from John's notes on Brad
Frost's AI & Design Systems course.

The course covers more than a design system. It describes the process around one: agreeing what a
product is before building it, keeping AI tools to the system's rules, and learning from real use.
Parley has most of the design system half. The product half is mostly missing.

This isn't a like-for-like copy of Brad's setup. Parley is a learning project with one person working
on it, so each idea has to be useful here or worth learning from. Each job below is its own piece of
work, and the order can change.

## The jobs

### 1. Write a spec for Parley

**Status:** not started

Say what Parley is before building more of it. Turn the [outline](Parley%20—%20design%20system%20outline.md)
into a spec that people and AI tools both read.

- Give it a status. It starts as a draft, and nothing is built from it until a person approves it.
- Add what's missing: non-goals (what Parley is not) and success criteria that can be checked.
- Add a resilience principle to the [design foundations](design-foundations.md), from Jeremy Keith's
  [Resilient Web Design](https://resilientwebdesign.com): find the core job, make it work with the
  simplest technology, then enhance it. Some components already work without JavaScript, but no
  principle says they should.
- Decide whether to add an `AGENTS.md`, so AI tools other than Claude Code find the rules too.

**Done when:** the spec is approved, and it's clear how to write one for a product built with Parley.

### 2. Check the pages people build

**Status:** not started

`npm run prompts` can check one file against Parley's rules, but nothing runs it on new pages, and
custom classes only get a warning. Stylelint doesn't cover the playground's CSS either.

- Give the check a clear name of its own, and have it suggest the fix as well as the fault.
- Run it automatically on the playground, both while AI is working and on pull requests.
- Look at the page in a browser too. The second inspection found layout faults that passed every rule.

**Done when:** a page with a made-up colour or class is caught without anyone remembering to check.

### 3. Add recipes

**Status:** not started

A recipe is an approved way of combining components, such as a page header, footer or settings section.
Parley has none, so AI tools work out the layout each time. The example pages in Storybook already
contain several, held together by their own CSS.

- Choose a few from the example pages. Don't invent new ones.
- Decide what a recipe is made of, and how it differs from a component.
- Offer them through the MCP server, and tell AI tools to look for a recipe before building from components.

**Done when:** "add a footer that recreates what's in the primary navigation" gives a footer made
from Parley, with nothing invented. Try the prompt before jobs 2 and 3 as well, to see the difference.

### 4. Build one small real product

**Status:** not started

Nothing uses Parley yet, so we can't tell what it's missing.

- Take a copy into an empty folder, write its spec, and build it with AI.
- Run the product inspection skill on the result.
- File each problem where it belongs: against the product, against Parley, or both.

**Done when:** the product exists and what it taught us is logged as issues.

### 5. Record how things are connected

**Status:** not started

A knowledge graph is a set of facts stored with the links between them. Parley already records which
token points to which. It doesn't record which components are built from others: Text input, Textarea
and Select all use Field, for example.

- Work the links out from the code, so they can't go out of date.
- Add an MCP tool that answers questions such as "what's affected if I change Field?"

**Done when:** an AI tool can answer that question without reading the code.

## What Parley does differently

| Brad's setup | Parley | Why |
| --- | --- | --- |
| Eddie is installed as packages | Each project takes its own copy | Teams rebrand it and change what they need |
| The process is a separate repo, installed into each project | The rules live in this repo | They travel with each copy. Split them out if a second project needs the same process |
| WCAG 2.1 AA | WCAG 2.2 AA | Set in the first outline |
| Mostly HTML, CSS and JavaScript, with Eleventy | React over plain HTML and CSS classes | The CSS works without React. Behaviour for the Radix components without it is still an open question |

## Not now

- **Tracking use and adoption:** nothing uses Parley yet. Revisit after job 4.
- **A store of personal context, like Brad's BF Brain:** the design foundations and decisions log do
  enough of this for now.
- **Nuxt:** Brad's choice for larger apps. It isn't relevant to Parley.
