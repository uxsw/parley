// Compares the variables in a theme's Figma file with the tokens in /tokens, and copies changes
// either way. The /parley-figma-sync command in Claude Code runs it and does the Figma side, because
// only a Figma connection can read or write the file. See "Keeping Figma and code in step" in
// figma/README.md.
//
// Usage: npm run --silent figma:sync -- <command> [--theme=<name>]
//   status [--ci]           what has changed in code since the last sync (never fails)
//   read                    prints a script to run in Figma. Save what it returns as a JSON file
//   compare <read.json>     what changed in Figma, in code, and in both
//   pull <read.json> [name…]   writes Figma's changes into /tokens
//   push <read.json> [name…] [--delete]   prints a script that writes code's changes to Figma
//   record <read.json> [--file=<key>]     saves what Figma and code agree on as the last sync
//
// figma/synced.<theme>.json holds the values both sides had at the last sync. With it, a
// difference has a direction: the side that no longer matches it is the side that changed. If
// both changed, it's a conflict, and neither command touches it until it's named: `pull` with a
// name takes Figma's value, `push` with a name takes the code's.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { format, resolveConfig } from 'prettier';
import { EXT, toDtcgColor } from './token-format.js';

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const [command, input, ...names] = args.filter((a) => !a.startsWith('--'));
const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const config = existsSync('parley.config.json') ? read('parley.config.json') : {};
const theme = flag('theme') ?? config.defaultTheme ?? 'default';
const SYNCED = `figma/synced.${theme}.json`;
const TOKENS = `figma/tokens.${theme}.json`;
const COLLECTIONS = ['Primitives', 'Foundation', 'Semantic', 'Components'];
const MAX_OPS = 300; // keeps one Figma script well under its 50,000 character limit

const fail = (message) => {
  console.error(`\n${message}\n`);
  process.exit(1);
};

// ---- The three sides. Each is a flat { 'Components/button/bg/primary': value }. A value is a
// hex colour, a number (px, weight), a string (font family), or '>name' for a link.

function codeValues() {
  if (!existsSync(TOKENS)) fail(`${TOKENS} is missing. Run: npm run figma:tokens -- ${theme}`);
  const out = {};
  const walk = (node, path) => {
    if (!('value' in node && typeof node.type === 'string')) {
      for (const [k, v] of Object.entries(node)) walk(v, [...path, k]);
      return;
    }
    // Figma variables can't hold motion, shadows or relative letter spacing.
    if (['other', 'boxShadow', 'letterSpacing'].includes(node.type)) return;
    const { value, type } = node;
    const link = /^\{([^}]+)\}$/.exec(value);
    const isNumber = ['dimension', 'number', 'fontWeights'].includes(type);
    out[path.join('/')] = link
      ? `>${link[1].replaceAll('.', '/')}`
      : isNumber
        ? +parseFloat(value).toFixed(4)
        : type === 'color'
          ? value.toLowerCase()
          : value;
  };
  const file = read(TOKENS);
  for (const c of COLLECTIONS) walk(file[c], [c]);
  return out;
}

const synced = existsSync(SYNCED) ? read(SYNCED) : null;
const code = codeValues();
const base = synced?.values ?? {};
// What a read is compared with: before the first sync, the code is the best guess.
const known = synced?.values ?? code;

// Values are read in groups. The Figma script gets a fingerprint of each group as it was at the
// last sync, and returns only the groups that differ, so a normal read is a few lines long.
const groupOf = (name) =>
  name
    .split('/')
    .slice(0, name.split('/')[1] === 'color' ? 3 : 2)
    .join('/');
function grouped(values) {
  const out = {};
  for (const [k, v] of Object.entries(values)) (out[groupOf(k)] ??= {})[k] = v;
  return out;
}
function fingerprint(values) {
  let h = 5381;
  const text = Object.entries(values)
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join('\n');
  for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) % 4294967296;
  return h;
}
const knownPrint = fingerprint(known);

function figmaValues(file) {
  if (!file || !existsSync(file)) fail('Give the JSON file saved from the Figma read script.');
  const dump = read(file);
  if (!dump.same || !dump.changed)
    fail(`${file} isn't what the read script returns. Run "read" again.`);
  if (dump.base !== knownPrint || dump.theme !== theme)
    fail('This read is from before the last sync, or for another theme. Run "read" again.');
  const groups = grouped(known);
  const out = Object.assign({}, ...dump.same.map((g) => groups[g]), ...Object.values(dump.changed));
  if (Object.keys(out).length !== dump.count)
    fail(
      `Figma has ${dump.count} variables but the file holds ${Object.keys(out).length}. ` +
        'Save the whole result of the read script.',
    );
  for (const note of dump.notes ?? []) console.error(`Note: ${note}`);
  return out;
}

// ---- Compare

function compare(figma) {
  const out = { code: [], figma: [], both: [] };
  for (const name of new Set([base, code, figma].flatMap((s) => Object.keys(s)))) {
    const item = { name, was: base[name], code: code[name], figma: figma[name] };
    if (item.code === item.figma) continue;
    if (item.figma === item.was) out.code.push(item);
    else if (item.code === item.was) out.figma.push(item);
    else out.both.push(item);
  }
  return out;
}

const show = (v) =>
  v === undefined ? '(none)' : String(v).startsWith('>') ? `→ ${v.slice(1)}` : String(v);
const change = (from, to) =>
  from === undefined
    ? `new, ${show(to)}`
    : to === undefined
      ? `removed (was ${show(from)})`
      : `${show(from)}  ⇒  ${show(to)}`;
const list = (title, items, line) => {
  if (!items.length) return;
  console.log(`\n${title} (${items.length})`);
  for (const i of items) console.log(`  ${i.name}: ${line(i)}`);
};

// What a person has to decide before a Figma change can go into the code.
function problem({ name, was, code: inCode, figma }) {
  const [collection] = name.split('/');
  if (inCode === undefined)
    return 'is a new variable. Add the token in /tokens with the CSS that uses it, then sync.';
  if (figma === undefined)
    return 'was deleted or renamed in Figma. Names are shared with the CSS: push it back, or change the code.';
  if (String(figma).startsWith('>')) {
    const targets = COLLECTIONS.map((c) => `${c}/${figma.slice(1)}`);
    if (!targets.some((t) => t in code)) return `links to ${figma.slice(1)}, which isn't in code.`;
    return null;
  }
  if (collection !== 'Primitives') {
    const same = Object.keys(code).filter(
      (k) => k.startsWith('Primitives/') && code[k] === figma && typeof was === 'string',
    );
    const hint = same.length
      ? ` Same value: ${same.map((k) => k.replace('Primitives/', '')).join(', ')}.`
      : '';
    return `has a plain value (${figma}) where the code needs a link to another variable.${hint}`;
  }
  if (typeof figma === 'string' && !figma.startsWith('#'))
    return 'is a font family. The code needs the whole font stack and the font itself: change it there.';
  return null;
}

const pick = (groups, side) => {
  const all = [...groups.code, ...groups.figma, ...groups.both];
  if (!names.length) return groups[side];
  return names.map(
    (n) =>
      all.find((i) => i.name === n || i.name.split('/').slice(1).join('/') === n) ??
      fail(`${n} is the same in Figma and code, or doesn't exist.`),
  );
};

// ---- Pull: change one value in a token file and leave the rest of its text alone. Writing the
// parsed JSON back would reorder keys such as "25" and "50".

// Returns where the value starts and ends. It may be an object, such as a colour or a size.
function valueSpan(text, path) {
  const stack = [];
  let start = null;
  let key = null;
  let previous = '';
  for (const m of text.matchAll(/"(?:[^"\\]|\\.)*"|[{}[\],:]|[^\s{}[\],:"]+/g)) {
    const t = m[0];
    const found =
      previous === ':' &&
      stack.length === path.length &&
      [...stack.slice(1), key].join('\n') === path.join('\n');
    if (t === ':') key = JSON.parse(previous);
    else if (t === '{' || t === '[') {
      if (found) start = m.index;
      stack.push(key);
      key = null;
    } else if (t === '}' || t === ']') {
      stack.pop();
      if (start !== null && stack.length === path.length) return [start, m.index + 1];
    } else if (found) return [m.index, m.index + t.length];
    previous = t;
  }
  return null;
}

function sourceOf(name) {
  const [collection, ...path] = name.split('/');
  const jsonIn = (dir) =>
    existsSync(dir)
      ? readdirSync(dir)
          .filter((f) => f.endsWith('.json'))
          .map((f) => `${dir}/${f}`)
      : [];
  const tier = { Primitives: 'primitive', Foundation: 'foundation' }[collection];
  const own = tier && theme !== 'default' ? jsonIn(`tokens/themes/${theme}/${tier}`) : [];
  const shared =
    collection === 'Semantic'
      ? ['tokens/semantic/surface-default.json', 'tokens/semantic/feedback.json']
      : jsonIn(`tokens/${tier ?? 'component'}`);
  for (const file of [...own, ...shared]) {
    const text = readFileSync(file, 'utf8');
    const span = valueSpan(text, [...path, '$value']);
    if (!span) continue;
    const token = path.reduce((node, key) => node[key], JSON.parse(text));
    return { file, text, span, token, shared: theme !== 'default' && !own.includes(file) };
  }
  return null;
}

// Figma's value in the form the token file uses: rem stays rem, px stays px.
function toSource(value, token) {
  if (typeof value === 'string') {
    if (value.startsWith('#')) return JSON.stringify(toDtcgColor(value));
    return JSON.stringify(
      value.startsWith('>') ? `{${value.slice(1).replaceAll('/', '.')}}` : value,
    );
  }
  const old = token.$value;
  const relative = +(value / 16).toFixed(5);
  if (old?.unit === 'px') return JSON.stringify({ value, unit: 'px' });
  if (old?.unit === 'rem') return JSON.stringify({ value: relative, unit: 'rem' });
  if (typeof old !== 'number') return null;
  return String(token.$extensions?.[EXT]?.unit === 'em' ? relative : value);
}

async function pull(items) {
  const skipped = [];
  const done = [];
  for (const item of items) {
    const reason = problem(item);
    const source = reason ? null : sourceOf(item.name);
    const next = source && toSource(item.figma, source.token);
    if (reason) skipped.push({ ...item, reason });
    else if (!source) skipped.push({ ...item, reason: 'has no token file.' });
    else if (source.shared)
      skipped.push({
        ...item,
        reason: `comes from ${source.file}, which every theme shares. Add an override in tokens/themes/${theme}.`,
      });
    else if (next === null)
      skipped.push({ ...item, reason: `can't be written in ${source.file}.` });
    else {
      const [start, end] = source.span;
      const text = source.text.slice(0, start) + next + source.text.slice(end);
      const options = await resolveConfig(source.file);
      writeFileSync(source.file, await format(text, { ...options, filepath: source.file }));
      done.push({ ...item, file: source.file });
    }
  }
  list('Written to /tokens', done, (i) => `${change(i.code, i.figma)}  in ${i.file}`);
  list('Not written: these need a decision', skipped, (i) => i.reason);
  if (done.some((i) => i.name.startsWith('Semantic/') && i.file.includes('surface-')))
    console.log(
      '\nFigma only has the default surface. Check whether subtle, inverse and brand need the same change.',
    );
  if (done.length)
    console.log(
      `\nNext: npm run tokens (checks contrast and the layer rules), then npm run figma:tokens -- ${theme}.`,
    );
}

// ---- Push

// Which Figma fields offer a new variable. Empty: none, so designers use the layer above.
function scopes(name) {
  const [collection, first, ...rest] = name.split('/');
  const part = rest.join('/');
  const fill = ['FRAME_FILL', 'SHAPE_FILL'];
  if (collection === 'Primitives')
    return (
      {
        'touch-size': ['WIDTH_HEIGHT'],
        'selection-control': ['WIDTH_HEIGHT'],
        size: ['WIDTH_HEIGHT'],
        'icon-size': ['WIDTH_HEIGHT'],
        radius: ['CORNER_RADIUS'],
        beak: ['CORNER_RADIUS'],
        'border-width': ['STROKE_FLOAT'],
        focus: part === 'offset' ? ['GAP'] : ['STROKE_FLOAT'],
        'font-family': ['FONT_FAMILY'],
        'font-weight': ['FONT_WEIGHT'],
      }[first] ?? []
    );
  if (collection === 'Foundation') return first === 'font-size' ? ['FONT_SIZE'] : ['GAP'];
  if (collection === 'Semantic') {
    if (/^data\//.test(part)) return [...fill, 'STROKE_COLOR'];
    if (/on-solid$/.test(part)) return [...fill, 'TEXT_FILL'];
    if (/(^|\/)border(\/|$)|^focus$/.test(part)) return ['STROKE_COLOR'];
    if (/^text\/|(^|\/)(text(-[a-z]+)?|placeholder)$/.test(part)) return ['TEXT_FILL'];
    return fill;
  }
  if (/shift|enter-offset|line-height|ratio/.test(part)) return [];
  if (/beak|radius/.test(part)) return ['CORNER_RADIUS'];
  if (/underline-hover/.test(part)) return ['WIDTH_HEIGHT', 'STROKE_FLOAT'];
  if (/(border|focus|highlight|rule)-width/.test(part)) return ['STROKE_FLOAT'];
  if (/font-family/.test(part)) return ['FONT_FAMILY'];
  if (/font-weight/.test(part)) return ['FONT_WEIGHT'];
  if (/font-size/.test(part)) return ['FONT_SIZE'];
  if (/gap|padding|focus-(offset|inset)|^eye\/inset$/.test(part)) return ['GAP'];
  if (/border|divider|(^|-)(focus|rule)$/.test(part)) return ['STROKE_COLOR'];
  if (/(^|[-/])fg([-/]|$)|^placeholder$/.test(part) && part !== 'go-fg') return ['TEXT_FILL'];
  return typeof resolved(name) === 'number' ? ['WIDTH_HEIGHT'] : fill;
}

const target = (value) =>
  COLLECTIONS.map((c) => `${c}/${String(value).slice(1)}`).find((k) => k in code);
const isLink = (value) => String(value).startsWith('>');
const resolved = (name) => (isLink(code[name]) ? resolved(target(code[name])) : code[name]);
const depth = (name) => (isLink(code[name]) ? 1 + depth(target(code[name])) : 0);

// Shared by both Figma scripts: finds the variables and reads them as this script writes them.
const FIGMA_HELPERS = `
const COLLECTIONS = ${JSON.stringify(COLLECTIONS)};
const collections = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => COLLECTIONS.includes(c.name));
const collection = new Map(collections.map((c) => [c.id, c]));
const variables = await figma.variables.getLocalVariablesAsync();
const nameById = new Map(variables.map((v) => [v.id, v.name]));
const hex = (c) => '#' + [c.r, c.g, c.b, ...(c.a < 1 ? [c.a] : [])].map((n) => Math.round(n * 255).toString(16).padStart(2, '0')).join('');
const valueOf = (v) => {
  const x = v.valuesByMode[collection.get(v.variableCollectionId).defaultModeId];
  if (x && x.type === 'VARIABLE_ALIAS') return '>' + (nameById.get(x.id) ?? 'a variable from another file');
  if (typeof x === 'number') return +x.toFixed(4);
  return x && typeof x === 'object' ? hex(x) : x;
};
const byName = new Map(variables.filter((v) => collection.has(v.variableCollectionId)).map((v) => [collection.get(v.variableCollectionId).name + '/' + v.name, v]));`;

function readScript() {
  const prints = Object.fromEntries(
    Object.entries(grouped(known)).map(([g, values]) => [g, fingerprint(values)]),
  );
  return `${FIGMA_HELPERS}
const groupOf = ${groupOf.toString()};
const grouped = ${grouped.toString()};
const fingerprint = ${fingerprint.toString()};
const prints = ${JSON.stringify(prints)};
const all = Object.fromEntries([...byName].map(([k, v]) => [k, valueOf(v)]));
const same = [], changed = {}, notes = [];
for (const [g, values] of Object.entries(grouped(all))) {
  if (fingerprint(values) === prints[g]) same.push(g);
  else changed[g] = values;
}
for (const c of collections) if (c.modes.length > 1) notes.push(c.name + ' has ' + c.modes.length + ' modes; only the first is synced.');
for (const n of COLLECTIONS) if (collections.filter((c) => c.name === n).length > 1) notes.push('There are two collections called ' + n + '.');
return { theme: ${JSON.stringify(theme)}, base: ${knownPrint}, count: byName.size, same, changed, notes };`;
}

function pushScript(items, withDelete) {
  const ops = items
    .filter((i) => i.code !== undefined)
    .sort((a, b) => depth(a.name) - depth(b.name))
    .map((i) => {
      const value = resolved(i.name);
      const type = typeof value === 'number' ? 'FLOAT' : value.startsWith('#') ? 'COLOR' : 'STRING';
      const [collection, ...path] = i.name.split('/');
      const syntax =
        collection === 'Components' ? `tokens.$${path.join('-')}` : `var(--pl-${path.join('-')})`;
      return i.figma === undefined
        ? { name: i.name, to: i.code, create: { type, scopes: scopes(i.name), syntax } }
        : { name: i.name, from: i.figma, to: i.code, link: target(i.code) };
    })
    .map((op) => ({ ...op, link: isLink(op.to) ? target(op.to) : undefined }));
  const gone = items
    .filter((i) => i.code === undefined)
    .map((i) => ({ name: i.name, from: i.figma }));
  if (ops.length > MAX_OPS)
    console.error(
      `${ops.length} changes: this script makes the first ${MAX_OPS}. Read and push again for the rest.`,
    );
  if (gone.length && !withDelete)
    console.error(
      `${gone.length} removed from code but still in Figma, left alone: ${gone.map((g) => g.name).join(', ')}. ` +
        'Deleting a variable is permanent, so ask first, then add --delete.',
    );
  return `${FIGMA_HELPERS}
const ops = ${JSON.stringify(ops.slice(0, MAX_OPS))};
const gone = ${JSON.stringify(withDelete ? gone : [])};
// Check everything first, so nothing is half done: Figma must still be as it was when read.
const problems = [];
for (const o of [...ops, ...gone]) {
  const v = byName.get(o.name);
  if (o.create ? v : !v || valueOf(v) !== o.from) problems.push(o.name + ' changed in Figma since it was read');
  if (o.link && !byName.has(o.link) && !ops.some((p) => p.create && p.name === o.link)) problems.push(o.name + ' links to ' + o.link + ', which is not in Figma');
}
if (gone.length) {
  const ids = new Map(gone.map((g) => [byName.get(g.name)?.id, g.name]));
  const uses = (o, where) => { for (const id of JSON.stringify(o ?? null).match(/VariableID:[^"]+/g) ?? []) if (ids.has(id)) problems.push(ids.get(id) + ' is still used by ' + where); };
  for (const v of variables) if (!ids.has(v.id) && !ops.some((o) => byName.get(o.name) === v)) uses(v.valuesByMode, v.name);
  for (const s of [...await figma.getLocalPaintStylesAsync(), ...await figma.getLocalTextStylesAsync(), ...await figma.getLocalEffectStylesAsync()]) uses([s.boundVariables, s.paints, s.effects], s.name);
  for (const p of figma.root.children) {
    await p.loadAsync();
    for (const n of p.findAll(() => true)) uses([n.boundVariables, Array.isArray(n.fills) ? n.fills : 0, Array.isArray(n.strokes) ? n.strokes : 0, n.effects], p.name + ' / ' + n.name);
  }
}
if (problems.length) return { stopped: 'Nothing was changed.', problems: [...new Set(problems)].slice(0, 50) };
for (const n of COLLECTIONS) if (ops.some((o) => o.create && o.name.startsWith(n + '/')) && !collections.some((c) => c.name === n)) {
  const c = figma.variables.createVariableCollection(n);
  c.renameMode(c.defaultModeId, 'Value');
  collections.push(c);
  collection.set(c.id, c);
}
for (const o of ops) if (o.create) {
  const [c, ...path] = o.name.split('/');
  const v = figma.variables.createVariable(path.join('/'), collections.find((x) => x.name === c), o.create.type);
  v.scopes = o.create.scopes;
  v.setVariableCodeSyntax('WEB', o.create.syntax);
  byName.set(o.name, v);
}
const colour = (h) => { const n = h.slice(1).match(/../g).map((x) => parseInt(x, 16) / 255); return { r: n[0], g: n[1], b: n[2], a: n[3] ?? 1 }; };
for (const o of ops) {
  const v = byName.get(o.name);
  v.setValueForMode(collection.get(v.variableCollectionId).defaultModeId, o.link ? figma.variables.createVariableAlias(byName.get(o.link)) : v.resolvedType === 'COLOR' ? colour(o.to) : o.to);
}
for (const g of gone) byName.get(g.name).remove();
return { created: ops.filter((o) => o.create).length, updated: ops.filter((o) => !o.create).length, deleted: gone.length };`;
}

// ---- Commands

const commands = {
  status() {
    const items = compare(base).code;
    if (!synced)
      return console.log(`Figma: no ${SYNCED} yet. Run /parley-figma-sync in Claude Code.`);
    if (!items.length)
      return console.log(`Figma: no token changes in code since the last sync (${synced.date}).`);
    const message = `Figma is behind: ${items.length} token change${items.length > 1 ? 's' : ''} in code since the last sync (${synced.date}). Run /parley-figma-sync in Claude Code.`;
    if (args.includes('--ci')) console.log(`::warning title=Figma is behind::${message}`);
    else console.log(message);
    for (const i of items.slice(0, 20)) console.log(`  ${i.name}: ${change(i.was, i.code)}`);
    if (items.length > 20) console.log(`  …and ${items.length - 20} more`);
  },
  read: () => console.log(readScript()),
  compare() {
    const groups = compare(figmaValues(input));
    list('Changed in Figma', groups.figma, (i) => {
      const reason = problem(i);
      return change(i.was, i.figma) + (reason ? `\n      Needs a decision: ${reason}` : '');
    });
    list('Changed in code', groups.code, (i) => change(i.was, i.code));
    list(
      'Changed in both, differently',
      groups.both,
      (i) => `was ${show(i.was)}; code ${show(i.code)}; Figma ${show(i.figma)}`,
    );
    if (!Object.values(groups).some((g) => g.length))
      console.log(`Figma and code match (${Object.keys(code).length} variables).`);
  },
  async pull() {
    const items = pick(compare(figmaValues(input)), 'figma');
    if (!items.length) return console.log('Nothing has changed in Figma.');
    await pull(items);
  },
  push() {
    const items = pick(compare(figmaValues(input)), 'code');
    if (!items.length) return console.error('Nothing has changed in code.');
    console.log(pushScript(items, args.includes('--delete')));
  },
  record() {
    const figma = figmaValues(input);
    const values = {};
    const open = [];
    for (const name of new Set([base, code, figma].flatMap((s) => Object.keys(s)))) {
      // Where the two still differ, keep the old value, so the difference keeps its direction.
      const value = code[name] === figma[name] ? code[name] : base[name];
      if (code[name] !== figma[name]) open.push(name);
      if (value !== undefined) values[name] = value;
    }
    const sorted = Object.fromEntries(Object.entries(values).sort(([a], [b]) => (a < b ? -1 : 1)));
    if (synced && !flag('file') && fingerprint(sorted) === knownPrint)
      console.log('Already recorded: nothing new agrees.');
    else {
      const file = flag('file') ?? synced?.file;
      const date = new Date().toISOString().slice(0, 10);
      writeFileSync(SYNCED, JSON.stringify({ file, date, values: sorted }, null, 2) + '\n');
      console.log(`${SYNCED}: ${Object.keys(sorted).length} variables. Commit it.`);
    }
    if (open.length) console.log(`Still different (${open.length}): ${open.join(', ')}`);
  },
};
if (!commands[command])
  fail(`Commands: ${Object.keys(commands).join(', ')}. See the top of scripts/figma-sync.js.`);
await commands[command]();
