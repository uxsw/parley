# The search page

`https://parley.johncowen.co.uk/search` answers questions about Parley from its documentation. It finds
the sections that match best, then asks Claude to write a short answer from those sections alone,
citing each one. The sections are shown under the answer, so people can check it.

It's a showpiece for the live site, built with Parley's components. It isn't part of Parley.

## How it works

1. The page (`site/SearchPage.tsx`) sends the question to `/api/ask`.
2. `mcp/ask.js` finds the six best sections with the same search as the MCP server (`mcp/search.js`)
   and sends them back straight away.
3. It checks the shared password sent with the question (see below). Without the right one, it stops here.
4. It sends the question to Claude Opus 5.5 with those sections and the list of every component, and
   streams the answer back as it's written. Claude answers questions about Parley only from what it's
   sent, citing the sections. It may add widely accepted advice, in a paragraph starting "In general,"
   so readers can tell it isn't from Parley's docs.

The page uses Parley's own AI components: PromptField for the question and AiAnswer for the answer. It says "AI",
never the name of the model.

**Stop** ends the request, and `mcp/ask.js` then stops Claude too, so nobody pays for words that no one will read. On Vercel
this needs `supportsCancellation` for `api/ask.js` in `vercel.json`. An answer that breaks off part of the way through stays on the
page, marked as unfinished.

If the password is missing or wrong, Claude isn't set up, a visitor has asked too many questions, or Claude can't answer, the page shows the sections without a written answer.

## Switch on written answers

Written answers need an Anthropic API key, which is paid for separately from a Claude subscription.

1. Sign in to the [Claude Console](https://platform.claude.com) and buy a small amount of prepaid
   credit, such as $10. When the credit runs out, answers stop, so it is the limit on what the page
   can cost. Leave automatic reload off.
2. In the Console, create an API key named `parley-search`. Copy it: it's shown once.
3. In Vercel, open the project and find **Environment Variables**. If you can't see it in the menu, type it
   in the **Find** box. Add two, for Production:
   - `ANTHROPIC_API_KEY`, with the key.
   - `ASK_PASSWORD`, with the password people will use. See The password.
4. Redeploy (the **Deployments** tab, the latest one, **Redeploy**).

Written answers stay off until both are set. Never put either in the code or in a commit.

## The password

Everyone can use the page and see the sections that match, which costs nothing. Written answers need one
password, shared by everyone you invite. There are no user accounts.

- **Choose** four or more random words, such as a password manager makes. Don't reuse one of your own
  passwords, because you'll be sending this to people.
- **Share it** by private message. People enter it the first time they ask a question, and their browser
  remembers it.
- **Change it** by editing `ASK_PASSWORD` in Vercel and redeploying. Everyone is asked for the new one the
  next time they ask a question, which is also how you remove someone.

It's a simple lock, not strong security. People can pass it on, and it's kept unencrypted in their
browser. The most a leak can cost is the prepaid credit you have left.

## What it costs and the limits

Each answer costs roughly 5 cents: about 5,000 tokens of sections in, and a short answer out.

- **Prepaid credit** is the hard limit.
- **20 questions an hour per visitor.** After that the page shows sources only. The count is kept
  in memory, so it resets whenever Vercel starts a fresh copy of the function. For a firmer limit,
  add a rate limit rule for `/api/ask` in the Vercel project's **Firewall**.
- **10 wrong passwords an hour per visitor.** After that even the right one is refused until the hour is up.
  It's counted in memory too.
- **Questions are limited to 200 characters**, and Claude is told to answer only questions about
  Parley, in under 150 words.

The Console's Usage page shows what's been spent.

## Try it on your computer

`npm run site` opens the page with the answers working. For written answers, create `.env.local`
(Git ignores it) containing `ANTHROPIC_API_KEY=` and your key, and `ASK_PASSWORD=` and any password, on separate lines.
Each question answered costs money.

## Change it

- **What Claude is told:** `SYSTEM` in `mcp/ask.js`.
- **How many sections it gets, and the model:** `SECTIONS` and `MODEL` in `mcp/ask.js`.
- **The example questions:** `EXAMPLES` in `site/SearchPage.tsx`.
- **Tests:** `tests/mcp/ask.test.js` uses a stand-in for Claude, and `tests/site/search.test.tsx` a
  stand-in for the server, so tests never cost anything.
