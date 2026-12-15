// The search page's answers: finds the sections that match a question, then asks Claude to answer
// from them alone, citing them. See docs/search.md.
//
// Answers stream back as lines of JSON (one event per line), so the page can show the sources
// straight away and the answer as it's written:
//   {"type":"sources","sources":[{"n":1,"name":"Button","heading":"…","excerpt":"…","url":"…"}]}
//   {"type":"text","text":"…"}               repeated, as Claude writes
//   {"type":"done"}                           the answer is complete
//   {"type":"unavailable","reason":"…"}      no written answer, so the sources are the answer
//
// The sources may be empty: Claude can still answer from the component list.

import Anthropic from '@anthropic-ai/sdk';
import { components, searchDocs, sourceUrl } from './search.js';

export const MODEL = 'claude-opus-5-5';
export const MAX_QUESTION_LENGTH = 200;
const SECTIONS = 6;

// The whole component list goes with every question: it's short, and it lets Claude say for sure
// whether Parley has something, which the matching sections alone can't show.
const SYSTEM = `You answer questions about Parley, a design system, on its public search page.

These are all of Parley's components. Nothing else exists:
${components.map((c) => `- ${c.name}: ${c.summary}`).join('\n')}

Each question comes with the sections of Parley's documentation that match it best, numbered. For \
anything about Parley itself (its components, props, classes, tokens, rules and how it changes), \
use only those sections and the list above. Cite each section you rely on with its number in square \
brackets, such as [2], right after the sentence it supports. Never invent components, props, \
classes or tokens.

If Parley doesn't have what's asked for, say so plainly, then suggest which of its components could \
do the job instead, if any.

You may add widely accepted design or accessibility advice that the sections don't cover, when it \
helps. Put it in its own paragraph starting "In general," and don't cite it, so readers can tell it \
isn't from Parley's documentation. Never present general advice as Parley's.

If the question isn't about Parley or building interfaces with it, say briefly that this page only \
answers questions about Parley, and nothing more.

Write in British English, in plain words. Keep answers under 200 words. Use short paragraphs, a \
bulleted list if it helps, and \`code\` for names of props, classes and tokens. No headings, tables \
or code blocks: the page shows the sections themselves underneath your answer.`;

/** A short plain-text preview of a section, without Markdown symbols or code. */
export function excerpt({ heading, body }, length = 220) {
  if (heading === 'Props') {
    const props = [...new Set([...body.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]))];
    return `Props: ${props.join(', ')}.`;
  }
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*\|?[\s|:-]+\|?\s*$/gm, ' ') // table divider rows
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, '')
    .replace(/\s*\|\s*/g, ' · ')
    .replace(/[*_`#>]/g, '')
    .replace(/(?:\s*·\s*)+/g, ' · ')
    .replace(/^\s*·\s*|\s*·\s*$/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 'Code examples.';
  return text.length > length ? `${text.slice(0, text.lastIndexOf(' ', length))}…` : text;
}

const prompt = (question, results) =>
  `${results.length ? '' : 'No sections of the documentation match this question.\n\n'}${results
    .map(
      (r, i) =>
        `<section number="${i + 1}" title="${r.name}: ${r.heading}">\n${r.body}\n</section>`,
    )
    .join('\n\n')}\n\nQuestion: ${question}`;

/**
 * Remembers how many questions each visitor asked in the last hour. It lives in the server's
 * memory, so it resets when Vercel starts a fresh copy: enough to stop casual overuse, and the
 * prepaid credit limit is the real cap (docs/search.md).
 */
export function createLimiter({ perHour = 20, now = Date.now } = {}) {
  const asked = new Map();
  return (visitor) => {
    const since = now() - 60 * 60 * 1000;
    const times = (asked.get(visitor) ?? []).filter((t) => t > since);
    if (times.length >= perHour) return false;
    asked.set(visitor, [...times, now()]);
    return true;
  };
}

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

/**
 * Builds the request handler. `client` is the Anthropic client, or null to give sources only.
 * Tests pass a fake one.
 */
export function createAskHandler({ client, limiter = createLimiter(), log = console.error }) {
  return async (request) => {
    if (request.method !== 'POST') return json(405, { error: 'Send questions with POST.' });

    let question;
    try {
      ({ question } = await request.json());
    } catch {
      return json(400, { error: 'Send JSON with a question.' });
    }
    question = typeof question === 'string' ? question.trim() : '';
    if (!question) return json(400, { error: 'Ask a question.' });
    if (question.length > MAX_QUESTION_LENGTH)
      return json(400, { error: `Keep questions under ${MAX_QUESTION_LENGTH} characters.` });

    const results = searchDocs(question, { limit: SECTIONS });
    const sources = results.map((r, i) => ({
      n: i + 1,
      kind: r.kind,
      name: r.name,
      heading: r.heading,
      excerpt: excerpt(r),
      url: sourceUrl(r),
    }));

    const visitor =
      request.headers.get('x-real-ip') ??
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
      'unknown';
    // A question nothing matches still goes to Claude: the component list may answer it.
    const unavailable = !client ? 'not-set-up' : !limiter(visitor) ? 'too-many-questions' : null;

    const encoder = new TextEncoder();
    const body = new ReadableStream({
      async start(controller) {
        const send = (event) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        send({ type: 'sources', sources });
        if (unavailable) {
          send({ type: 'unavailable', reason: unavailable });
          return controller.close();
        }
        try {
          // Fallbacks: if Opus 5.5's safety checks decline a question by mistake, the API
          // re-runs it on the model Anthropic recommends for that case, in the same call.
          const stream = client.beta.messages.stream({
            model: MODEL,
            max_tokens: 4000,
            betas: ['server-side-fallback-2026-07-01'],
            fallbacks: 'default',
            // Short answers from sections it's given don't need deep thought, and low effort
            // answers sooner.
            output_config: { effort: 'low' },
            system: SYSTEM,
            messages: [{ role: 'user', content: prompt(question, results) }],
          });
          for await (const event of stream) {
            if (event.type === 'content_block_delta' && event.delta.type === 'text_delta')
              send({ type: 'text', text: event.delta.text });
          }
          const message = await stream.finalMessage();
          send(
            message.stop_reason === 'refusal'
              ? { type: 'unavailable', reason: 'declined' }
              : { type: 'done' },
          );
        } catch (error) {
          log('Parley search: Claude request failed', error);
          send({ type: 'unavailable', reason: 'error' });
        }
        controller.close();
      },
    });
    return new Response(body, {
      headers: {
        'content-type': 'application/x-ndjson; charset=utf-8',
        'cache-control': 'no-store',
      },
    });
  };
}

/** The live handler. Without ANTHROPIC_API_KEY it still answers, with sources only. */
export const handleAsk = createAskHandler({
  client: process.env.ANTHROPIC_API_KEY ? new Anthropic() : null,
});
