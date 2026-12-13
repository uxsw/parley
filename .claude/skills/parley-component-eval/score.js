// Scores a component eval. See SKILL.md for how to gather the results.
//   node .claude/skills/parley-component-eval/score.js <results.json> [--rubric=<file>]
// Exit code: 0 PASS, 1 FAIL, 2 REVIEW, 3 the results file has mistakes in it.
//
// - Any must-pass that fails: FAIL, whatever the score.
// - A must-pass nobody could settle: REVIEW, because a person has to look.
// - "unsure" and missing results never count as passes or fails. If they could tip the score over
//   or under the threshold, the verdict is REVIEW.

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const rubricFile = args.find((a) => a.startsWith('--rubric='))?.slice('--rubric='.length);
const stop = (lines) => {
  console.error([lines].flat().join('\n'));
  process.exit(3);
};
const read = (path) => {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    return stop(`Can't read ${path instanceof URL ? path.pathname : path}: ${e.message}`);
  }
};

if (!file) stop('Usage: score.js <results.json> [--rubric=<file>]');
const { threshold, criteria } = read(rubricFile ?? new URL('rubric.json', import.meta.url));
const { component, scope, results } = read(file);

const SCOPES = {
  both: ['code', 'figma', 'both'],
  code: ['code', 'both'],
  figma: ['figma', 'both'],
};
const mistakes = [];
if (!component) mistakes.push('"component" is missing');
if (!Object.hasOwn(SCOPES, scope)) mistakes.push('"scope" must be both, code or figma');
if (!Array.isArray(results)) mistakes.push('"results" must be a list');
if (mistakes.length) stop(mistakes);

const inScope = criteria.filter((c) => SCOPES[scope].includes(c.side));
const found = new Map();
for (const r of results) {
  const c = inScope.find((x) => x.id === r.id);
  if (!c) mistakes.push(`${r.id}: not in the rubric for scope "${scope}"`);
  else if (found.has(r.id)) mistakes.push(`${r.id}: listed twice`);
  else if (!['pass', 'fail', 'unsure', 'n/a'].includes(r.result))
    mistakes.push(`${r.id}: result must be pass, fail, unsure or n/a`);
  else if (r.result === 'n/a' && !c.mayNotApply) mistakes.push(`${r.id}: can't be n/a`);
  if (!r.evidence?.trim()) mistakes.push(`${r.id}: needs evidence`);
  if (r.result === 'fail' && !r.fix?.trim()) mistakes.push(`${r.id}: a fail needs a fix`);
  if (r.count !== undefined) {
    const [met, total] = Array.isArray(r.count) ? r.count : [];
    if (r.result !== 'fail') mistakes.push(`${r.id}: only a fail takes a count`);
    else if (!(Number.isInteger(met) && Number.isInteger(total) && met >= 0 && met < total))
      mistakes.push(`${r.id}: count must be [met, total], with met less than total`);
  }
  found.set(r.id, r);
}
if (mistakes.length) stop(mistakes);

const rows = inScope.map((c) => {
  const r = found.get(c.id) ?? { result: 'unsure', evidence: 'No result given.' };
  const share = r.result === 'pass' ? 1 : r.count ? r.count[0] / r.count[1] : 0;
  return { ...c, ...r, share };
});
const sum = (list, value) => list.reduce((total, x) => total + value(x), 0);
const applies = rows.filter((r) => r.result !== 'n/a');
const settled = applies.filter((r) => r.result !== 'unsure');
const total = sum(applies, (r) => r.weight);
const earned = sum(settled, (r) => r.weight * r.share);
const open = total - sum(settled, (r) => r.weight);
const lowest = total ? (earned / total) * 100 : 0;
const highest = total ? ((earned + open) / total) * 100 : 0;

const blockers = rows.filter((r) => r.mustPass && r.result === 'fail');
const toReview = rows.filter((r) => r.result === 'unsure');
const verdict =
  blockers.length || highest < threshold
    ? 'FAIL'
    : toReview.some((r) => r.mustPass) || lowest < threshold
      ? 'REVIEW'
      : 'PASS';

const one = (n) => String(Math.round(n * 10) / 10);
const score = open ? `between ${one(lowest)} and ${one(highest)}` : one(lowest);
const cell = (text) => text.replace(/\s+/g, ' ').replaceAll('|', '\\|');
const list = (title, items) => (items.length ? ['', `${title}:`, ...items] : []);

console.log(
  [
    `${component} (${scope === 'both' ? 'code and Figma' : `${scope} only`}): ${verdict}`,
    `Score: ${score} out of 100 (needs ${threshold})`,
    ...list(
      'Must fix',
      blockers.map((r) => `- ${r.id}: ${r.evidence} Fix: ${r.fix}`),
    ),
    ...list(
      'Needs a person to look',
      toReview.map((r) => `- ${r.id}${r.mustPass ? ' (must pass)' : ''}: ${r.evidence}`),
    ),
    ...list(
      'Worth fixing',
      rows.filter((r) => r.result === 'fail' && !r.mustPass).map((r) => `- ${r.id}: ${r.fix}`),
    ),
    '',
    '| Check | Result | Weight | Evidence |',
    '| --- | --- | --- | --- |',
    ...rows.map(
      (r) =>
        `| ${r.id}${r.mustPass ? ' (must)' : ''} | ${r.result}${r.count ? ` (${r.count.join(' of ')})` : ''} | ${r.weight} | ${cell(r.evidence)} |`,
    ),
  ].join('\n'),
);
process.exit({ PASS: 0, FAIL: 1, REVIEW: 2 }[verdict]);
