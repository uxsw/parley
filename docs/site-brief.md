# Parley website: brief

**Status: approved by John, 24 December 2026.** The plan for building it starts with the
[first slice](site-first-slice.md).

## What it is

A website that presents Parley as a product: what it is, how it's made, and how to make your own. It is
also the first real thing built with Parley, so it shows us what the system is missing. That makes it
job 4 on the [roadmap](roadmap.md), "Build one small real product".

## Who it's for

> Designers and design engineers who want to see how a system like this is made, and take it as a
> starting point for their own.

**The home page speaks to colleagues and clients first** (John, 1 January 2027). It shows what a design system with AI at its core
makes possible. Designers and design engineers have the Components page, and everything after it. See the
[spec](site-pages.md).

It's also John's portfolio piece, and a reference for John's own work. If it works for the people above, it does both.
We don't expect many people to use Parley as it stands on a real project.

## What a visitor should leave with

1. A clear sense of Parley's character, within the first screen.
2. An understanding of how the parts connect: tokens, Figma, code, docs and AI tools.
3. A way to start their own copy.

## Structure

| Section | What's there |
| --- | --- |
| **Home** | What AI at the core of a design system makes possible, with Parley's personality on show |
| **How it's made** | Tokens, Figma sync, AI skills and the MCP server, testing, how decisions get made |
| **Foundations** | Principles, colour, type, surfaces, and "Whose turn is it?" |
| **Components** | One page with all of them, their checks and what's missing (built). Later, a page each: guidance, live examples, links to Storybook and Figma |
| **Patterns** | Ways of combining components, added as the example pages need them |
| **Examples** | Full pages, listed below |
| **Journal** | The story behind decisions, written as articles |
| **Make it yours** | How to take a copy and rebrand it. The GitHub repo is already public and set up as a template |

"Ask Parley", the search page, stays at `/search` and is linked from every page. Written answers need a
password (see below).

## Example pages

Every example is about Parley. There is no second, made-up organisation.

| Page | What it tests | Real or fictional |
| --- | --- | --- |
| Journal article | Long reading, pictures, quotes, code | Real |
| System health dashboard | Dense data, tables, charts, status | Real: component status, contrast and test results |
| Theme builder | A long form with a useful result | Real: gives you the settings for your own copy |
| Pricing | Comparing options, persuading | Fictional |
| Sign up and pay | Personal details, payment, errors, several steps | Fictional |
| Account and billing | Settings, invoices, cancelling a plan | Fictional |

### Rules for the fictional pages

Parley is free and has no paid plan, so nobody should be able to mistake these pages for a real offer.

- **Labelled in words** at the top of every page and beside any form that asks for details, such as:
  "Example only. Parley is free, and there is no paid plan."
- **Nothing is sent or saved.** Forms come filled in with made-up details, and payment fields can't be
  edited, so nobody types in a real card number. Visitors pick an outcome, such as "card declined", to see the
  errors.
- **Kept to Examples.** Real pages never mention the paid plan as if it exists, and search engines are
  asked not to list the fictional pages.
- **No invented praise.** No made-up customers, quotes or usage figures anywhere on the site.

## Expressive now, in the system later

The site can go further than Parley does today. The long-term aim is highly crafted, expressive pages
that are built entirely from the system. Ideas get there in four steps:

1. **Try it** on the site, in CSS kept apart from Parley's.
2. **Note it** in a log: what Parley couldn't express, and why it mattered.
3. **Propose it** when it's wanted a second time, through the [proposals process](proposals.md).
4. **Promote or drop it.** If it's promoted, the site switches to the real version and its custom CSS goes.

Some moments should stay one-offs. Buttons, fields and other controls always come from Parley, and
everything meets WCAG 2.2 AA and respects reduced motion, however expressive the page is.

Expression can enter the components as long as its values live in tokens, so another project can turn it
down. That's principle 3 in [design foundations](design-foundations.md), reworded for this on
24 December 2026.

## Ask Parley: a shared password for written answers

Each written answer is paid for by John, so only people John invites can get one. There are no user accounts.

- **Open to everyone:** the page, and searching the documentation. A question still lists the sections
  that match best, which costs nothing.
- **Needs the password:** the answer written by Claude. The page asks for the password once and
  remembers it in that browser.
- **Checked on the server**, before anything is sent to Claude, so nobody can get round it by calling the
  address behind the page directly.
- **One password for everyone**, kept in Vercel's settings and never in the code, which is public. Changing
  it there and redeploying locks everyone out until John shares the new one.
- **If no password is set, written answers are off**, so a missed setting can't leave them open.
- **Existing limits stay:** 20 questions an hour per visitor, and prepaid credit without automatic reload.
  Wrong passwords are limited too.

It isn't strong security: people can pass the password on, and John can't remove one person without
changing it for everyone. The most a leak can cost is the credit left on the account.

This is built into today's search page already. [The search page](search.md) says how to set it up.

## How it's built

- **Astro**, in this repo. It turns the React components into plain HTML, and loads JavaScript only for
  the parts that need it, such as a live Select.
- **One source for the words.** Component pages are built from the existing `.guidance.md` files.
- **Vercel**, where Storybook, search and the MCP server already run.
- **The site takes over the main address**, and Storybook moves to `/storybook`. Old Storybook links
  redirect, and the links given out by search, the MCP server and the 404 page are updated.

## What it won't do

- Replace Storybook, which stays the place to test components in every state and surface.
- Have real accounts, payments or a content management system.
- Offer Parley as an installable package. People take a copy.
- Have a dark mode, until Parley does.

## First slice

Three pages, chosen because they are so different from each other:

1. **Home**, for character
2. **Button**, for the component page that the other pages will copy
3. **The beak**, a journal article on Parley's most distinctive idea

They need a site header, footer, side navigation, code block and long-form text styles, none of which
Parley has. Build them on the site first and log them as gaps. Storybook's specimen pages already have
rough versions of some.

Build the slice at a preview address, following the [plan](site-first-slice.md). John moved it to the main address on 29 December 2026, before the slice was finished.

**Done when:** all three pages are live, work on a phone and by keyboard, and the log has its first
entries.

## How we'll know it's working

- Someone who has never seen Parley can say what it is and what's different about it after a minute on
  the home page.
- Someone can take a copy and change its colours by following the site alone.
- At least one idea from the site has been promoted into Parley.
- The site's custom CSS shrinks as Parley grows.

## To decide

Do the specimen pages in Storybook move to Examples, or stay as a place to review the visual design?
Suggestion: keep them until the site's versions replace them.
