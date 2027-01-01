// Reads docs/decisions.md for the MCP server's find_decisions. Every entry needs a status, so that AI tools
// can tell a decision that still stands from one that has been changed or replaced since.

const HEADING = /^## (.+) \((\d{4}-\d\d-\d\d)\)$/;
const STATUS = /^- \*\*Status:\*\* ((?:.|\n(?= {2}))+)\n/;
const KINDS = { Stands: 'stands', Changed: 'changed', Replaced: 'replaced' };

/** Each decision, newest first: its title, date, status, the titles of any later decisions that affect it, and its words. */
export function readDecisions(markdown) {
  const entries = [];
  let inCode = false;
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) inCode = !inCode;
    const heading = !inCode && line.match(HEADING);
    if (heading) entries.push({ title: heading[1], date: heading[2], lines: [] });
    else entries.at(-1)?.lines.push(line);
  }

  const titles = new Set(entries.map(({ title }) => title));
  return entries.map(({ title, date, lines }) => {
    const words = `${lines.join('\n').trim()}\n`;
    const found = words.match(STATUS);
    const note = found?.[1].replace(/\s+/g, ' ');
    const status = KINDS[note?.match(/^\w+/)[0]];
    if (!status)
      throw new Error(
        `docs/decisions.md: "${title}" must start with a status: Stands, Changed by "…" or Replaced by "…".`,
      );
    const by = [...note.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    const unknown = by.find((name) => !titles.has(name) || name === title);
    if (unknown)
      throw new Error(
        `docs/decisions.md: "${title}" names a decision that doesn't exist: "${unknown}".`,
      );
    if ((status === 'stands') !== (by.length === 0))
      throw new Error(
        `docs/decisions.md: "${title}" must name the later decision if it's changed or replaced, and none if it stands.`,
      );
    return { title, date, status, by, note, body: words.replace(STATUS, '').trim() };
  });
}
