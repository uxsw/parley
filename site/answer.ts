// Turns Claude's answer into blocks the page can render as elements, never as raw HTML. It
// understands only what the answer is asked to use: paragraphs, bulleted lists, `code`, **bold**
// and citations such as [2] or [1, 3].

export type Inline =
  | { type: 'text'; text: string }
  | { type: 'code'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'cite'; n: number };
export type Block = { type: 'paragraph'; parts: Inline[] } | { type: 'list'; items: Inline[][] };

const INLINE = /`([^`]+)`|\*\*([^*]+)\*\*|\[(\d+(?:\s*,\s*\d+)*)\]/g;

export function parseInline(text: string): Inline[] {
  const parts: Inline[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) parts.push({ type: 'text', text: text.slice(last, m.index) });
    if (m[1] !== undefined) parts.push({ type: 'code', text: m[1] });
    else if (m[2] !== undefined) parts.push({ type: 'strong', text: m[2] });
    else for (const n of m[3].split(',')) parts.push({ type: 'cite', n: Number(n) });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ type: 'text', text: text.slice(last) });
  return parts;
}

const BULLET = /^\s*[-*•]\s+/;

export function parseAnswer(answer: string): Block[] {
  return answer
    .trim()
    .split(/\n\s*\n/)
    .flatMap((chunk): Block[] => {
      const lines = chunk.split('\n').filter((line) => line.trim());
      if (!lines.length) return [];
      if (lines.every((line) => BULLET.test(line)))
        return [
          { type: 'list', items: lines.map((line) => parseInline(line.replace(BULLET, ''))) },
        ];
      return [{ type: 'paragraph', parts: parseInline(lines.join(' ')) }];
    });
}

/** Reads a stream of lines of JSON, calling back with each event as it arrives. */
export async function readEvents<T>(body: ReadableStream<Uint8Array>, onEvent: (event: T) => void) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) if (line.trim()) onEvent(JSON.parse(line) as T);
  }
  if (buffer.trim()) onEvent(JSON.parse(buffer) as T);
}
