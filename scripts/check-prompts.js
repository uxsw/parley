// Prompt test set: checks AI-generated UI against Parley's rules.
//
// Each tests/prompts/<id>.json holds a prompt and the patterns a good answer must contain.
// Paste the prompt into Claude Code, Cursor or Figma Make, save the code it produces as
// tests/prompts/outputs/<id>.tsx (or .html), then run `npm run prompts`.
//
// Every output is also checked against the general rules below. Errors fail the run.
// Usage: npm run prompts            check every output that exists
//        npm run prompts -- <file>  check one file against the general rules only
// In prompt patterns, ATTRS matches a tag's attributes (JSX-aware): "<ButtonATTRSshape=\"round\"".

import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import * as sass from 'sass';

const css = sass.compile('src/styles/parley.scss').css;
const knownClasses = new Set(css.match(/\.pl-[a-z0-9_-]+/g).map((c) => c.slice(1)));

const RULES = [
  { re: /#[0-9a-f]{3,8}\b(?![^<]*<\/svg>)/gi, msg: 'hard-coded hex colour' },
  { re: /\b(rgba?|hsla?|oklch|oklab|lab|lch)\(/gi, msg: 'hard-coded colour function' },
  { re: /\bstyle=\s*["{]/g, msg: 'inline style' },
  {
    re: /--pl-color-(neutral|brand|red|amber|green|white|black)\b/g,
    msg: 'palette token used directly (use a semantic token)',
  },
  {
    re: /\b(margin|padding|gap|font-size|border-radius)[\w-]*\s*:\s*[\d.]+(px|rem|em)\b/g,
    msg: 'hard-coded size (use a token)',
  },
  {
    re: /<(div|span|li|td)\b[^>]*\bon[Cc]lick=/g,
    msg: 'click handler on a non-interactive element',
  },
];

// Matches the attributes of a tag, including JSX expressions such as icon={<Icon />}.
// Prompt patterns can use the placeholder ATTRS for this.
const ATTRS = String.raw`(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*?`;
const pattern = (p) => new RegExp(p.replaceAll('ATTRS', ATTRS), 's');

const UTILITY =
  /^(flex|grid|block|hidden|(bg|text|border|p[xytblr]?|m[xytblr]?|gap|rounded|w|h|font|space-[xy])-.+)$/;

function classesIn(src) {
  const out = [];
  for (const m of src.matchAll(/class(?:Name)?=["'{`]+([^"'`}]+)/g))
    out.push(...m[1].split(/\s+/).filter(Boolean));
  return out;
}

function iconOnlyWithoutLabel(src) {
  const issues = [];
  // React: self-closing <Button … /> has no visible label.
  for (const m of src.matchAll(new RegExp(`<Button\\b(${ATTRS})\\/>`, 'gs'))) {
    if (!/aria-label(ledby)?=/.test(m[1])) issues.push('icon-only <Button /> without aria-label');
  }
  // HTML: <button> or button-styled <a> whose only content is an icon.
  for (const m of src.matchAll(/<(button|a)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    // Inside a native select: the browser fills it with the chosen option.
    if (m[3].includes('<selectedcontent>')) continue;
    const text = m[3]
      .replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, '')
      .replace(/<svg[\s\S]*?<\/svg>/g, '')
      .replace(/<[^>]+>/g, '')
      .trim();
    if (!text && !/aria-label(ledby)?=/.test(m[2]))
      issues.push(`<${m[1]}> with no text and no aria-label`);
  }
  return issues;
}

function checkGeneral(src, isTsx) {
  const errors = [];
  const warnings = [];
  for (const { re, msg } of RULES) {
    const hits = src.match(re);
    if (hits) errors.push(`${msg}: ${[...new Set(hits)].slice(0, 3).join(', ')}`);
  }
  for (const c of new Set(classesIn(src))) {
    if (c.startsWith('pl-')) {
      if (!knownClasses.has(c)) errors.push(`unknown Parley class: ${c}`);
    } else if (UTILITY.test(c)) errors.push(`utility (Tailwind-style) class: ${c}`);
    else warnings.push(`non-Parley class: ${c}`);
  }
  errors.push(...iconOnlyWithoutLabel(src));
  if (isTsx && /<button\b/.test(src)) warnings.push('raw <button> in React: prefer <Button>');
  if (isTsx && /className="[^"]*pl-(button|stack|grid)\b/.test(src))
    warnings.push('pl- component class in React: prefer the component');
  return { errors, warnings };
}

function print(label, { errors, warnings, missing = [] }) {
  const ok = !errors.length && !missing.length;
  console.log(`${ok ? '✔' : '✖'} ${label}`);
  for (const m of missing) console.log(`    missing: ${m}`);
  for (const e of errors) console.log(`    error:   ${e}`);
  for (const w of warnings) console.log(`    warning: ${w}`);
  return ok;
}

let failed = 0;
const single = process.argv[2];

if (single) {
  const src = await readFile(single, 'utf8');
  if (!print(single, checkGeneral(src, single.endsWith('.tsx')))) failed++;
} else {
  const files = (await readdir('tests/prompts')).filter((f) => f.endsWith('.json')).sort();
  let run = 0;
  for (const f of files) {
    const test = JSON.parse(await readFile(`tests/prompts/${f}`, 'utf8'));
    const out = `tests/prompts/outputs/${test.id}.${test.target}`;
    if (!existsSync(out)) {
      console.log(`- ${test.id}: no output yet (${out})`);
      continue;
    }
    run++;
    const src = await readFile(out, 'utf8');
    const result = checkGeneral(src, test.target === 'tsx');
    result.missing = test.expect
      .filter((e) => !pattern(e.pattern).test(src))
      .map((e) => e.description);
    if (!print(test.id, result)) failed++;
  }
  console.log(`\n${run} of ${files.length} prompts have outputs; ${run - failed} passed.`);
}
process.exit(failed ? 1 : 0);
