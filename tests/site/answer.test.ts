import { describe, expect, it } from 'vitest';
import { parseAnswer, parseInline, readEvents } from '../../site/answer';

// The search page's answers: what it makes of the text Claude writes.

describe('an answer', () => {
  it('keeps code, bold text and citations apart from the words', () => {
    expect(parseInline('Use `variant="danger"` **only** to confirm [1, 3].')).toEqual([
      { type: 'text', text: 'Use ' },
      { type: 'code', text: 'variant="danger"' },
      { type: 'text', text: ' ' },
      { type: 'strong', text: 'only' },
      { type: 'text', text: ' to confirm ' },
      { type: 'cite', n: 1 },
      { type: 'cite', n: 3 },
      { type: 'text', text: '.' },
    ]);
  });

  it('splits into paragraphs and lists', () => {
    const blocks = parseAnswer('First line\ncontinued.\n\n- one [2]\n- two\n\nLast.');
    expect(blocks.map((b) => b.type)).toEqual(['paragraph', 'list', 'paragraph']);
    expect(blocks[1]).toMatchObject({ type: 'list', items: [[{ text: 'one ' }, { n: 2 }], [{}]] });
  });

  it('never treats markup as markup', () => {
    expect(parseInline('<img src=x onerror=alert(1)>')).toEqual([
      { type: 'text', text: '<img src=x onerror=alert(1)>' },
    ]);
  });

  it('can be half-written', () => {
    expect(() => parseAnswer('Use `Butt')).not.toThrow();
  });
});

describe('the stream of events', () => {
  it('is read line by line, however it is split', async () => {
    const chunks = ['{"type":"text","te', 'xt":"a"}\n{"type":"do', 'ne"}'];
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk));
        controller.close();
      },
    });
    const events: unknown[] = [];
    await readEvents(body, (event) => events.push(event));
    expect(events).toEqual([{ type: 'text', text: 'a' }, { type: 'done' }]);
  });
});
