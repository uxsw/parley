# The search page

`https://parley.johncowen.co.uk/search` answers questions about Parley from its documentation. It finds
the sections that match best, then asks Claude to write a short answer from those sections alone,
citing each one. The sections are shown under the answer, so people can check it.

It's a showpiece for the live site, built with Parley's components. It isn't part of Parley.

## How it works

1. The page (`site/search.tsx`) sends the question to `/api/ask`.
2. `mcp/ask.js` finds the six best sections with the same search as the MCP server (`mcp/search.js`)
   and sends them back straight away.
3. It sends the question to Claude Opus 5.5 with those sections and the list of every component, and
   streams the answer back as it's written. Claude answers questions about Parley only from what it's
   sent, citing the sections. It may add widely accepted advice, in a paragraph starting "In general,"
   so readers can tell it isn't from Parley's docs.

If Claude isn't set up, a visitor has asked too many questions, or Claude can't answer, the page shows the sections without a written answer.

## Switch on written answers

Written answers need an Anthropic API key, which is paid for separately from a Claude subscription.

1. Sign in to the [Claude Console](https://platform.claude.com) and buy a small amount of prepaid
   credit, such as $10. When the credit runs out, answers stop, so it is the limit on what the page
   can cost. Leave automatic reload off.
2. In the Console, create an API key named `parley-search`. Copy it: it's shown once.
3. In Vercel, open the project's **Settings → Environment Variables** and add `ANTHROPIC_API_KEY`
   with the key, for Production. Then redeploy (the **Deployments** tab, the latest one, **Redeploy**).

Never put the key in the code or in a commit.

## What it costs and the limits

Each answer costs roughly 5 cents: about 5,000 tokens of sections in, and a short answer out.

- **Prepaid credit** is the hard limit.
- **20 questions an hour per visitor.** After that the page shows sources only. The count is kept
  in memory, so it resets whenever Vercel starts a fresh copy of the function. For a firmer limit,
  add a rate limit rule for `/api/ask` in the Vercel project's **Firewall**.
- **Questions are limited to 200 characters**, and Claude is told to answer only questions about
  Parley, in under 150 words.

The Console's Usage page shows what's been spent.

## Try it on your computer

`npm run site` opens the page with the answers working. For written answers, create `.env.local`
(Git ignores it) containing `ANTHROPIC_API_KEY=` and your key. Each question you ask costs money.

## Change it

- **What Claude is told:** `SYSTEM` in `mcp/ask.js`.
- **How many sections it gets, and the model:** `SECTIONS` and `MODEL` in `mcp/ask.js`.
- **The example questions:** `EXAMPLES` in `site/search.tsx`.
- **Tests:** `tests/mcp/ask.test.js` uses a stand-in for Claude, so tests never cost anything.
