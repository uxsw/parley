// Builds a Tokens Studio file for one theme, to set up a project's Figma file.
// See figma/README.md for how to import it.
//
// Usage: npm run figma:tokens                  the default theme (parley.config.json)
//        npm run figma:tokens -- <theme>       another theme
//        npm run figma:tokens -- <theme> --surfaces   every surface as a mode (needs paid plans)
//
// Output: figma/tokens.<theme>.json, one file in Tokens Studio's own single-file format (value and
// type, not the DTCG $value and $type, which its import can misread), with four
// token sets that become four Figma variable collections:
//   Primitives   tokens/primitive, with the theme's overrides applied
//   Foundation   tokens/foundation
//   Semantic     tokens/semantic/feedback + surface-default (with --surfaces: one set per surface,
//                and a Surface theme group, so Tokens Studio's paid theme export makes modes)
//   Components   tokens/component
// References are kept ({color.brand.600}), so Figma variables alias each other like the code.
//
// A Figma file holds one theme: a project picks its theme and generates this file. Figma's free
// plan allows one mode per collection, so by default the file has the default surface and the UI
// type scale only; content scale sizes are still there as primitives (font-size-content.*).
//
// For Figma: rem and em become px (Figma has no relative units; em is taken at 16px), $type is
// set on every token rather than its group, and a font stack becomes one family name Figma can
// use: the first that isn't generic, without Fontsource's " Variable" suffix, or
// $extensions["uk.co.parley"].figma if set.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { EXT, toCssValues } from './token-format.js';

const args = process.argv.slice(2);
const config = existsSync('parley.config.json')
  ? JSON.parse(readFileSync('parley.config.json', 'utf8'))
  : {};
const theme = args.find((a) => !a.startsWith('--')) ?? config.defaultTheme ?? 'default';
const withSurfaces = args.includes('--surfaces');
const SURFACES = ['default', 'subtle', 'inverse', 'brand'];
const BASE_PX = 16;

const themes = ['default', ...readdirSync('tokens/themes')];
if (!themes.includes(theme)) {
  console.error(`\nUnknown theme "${theme}". Themes: ${themes.join(', ')}\n`);
  process.exit(1);
}

const read = (file) => toCssValues(JSON.parse(readFileSync(file, 'utf8')));
const jsonIn = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.json'))
        .sort()
        .map((f) => `${dir}/${f}`)
    : [];
const isToken = (node) => node && typeof node === 'object' && '$value' in node;

// Deep merge: a theme's token replaces the base token at the same path.
function merge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (isToken(v) || typeof v !== 'object' || !target[k] || typeof target[k] !== 'object') {
      target[k] = structuredClone(v);
    } else merge(target[k], v);
  }
  return target;
}
const mergeFiles = (files) => files.reduce((acc, f) => merge(acc, read(f)), {});

const GENERIC = new Set([
  'system-ui',
  '-apple-system',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
  'sans-serif',
  'serif',
  'monospace',
]);
function figmaFamily(token) {
  const override = token.$extensions?.[EXT]?.figma;
  if (override) return override;
  const families = String(token.$value)
    .split(',')
    .map((f) => f.trim().replace(/^['"]|['"]$/g, ''));
  const name = families.find((f) => !GENERIC.has(f)) ?? families[0];
  return name.replace(/ Variable$/, '');
}

// Tokens Studio reads letter spacing as a percentage of the font size, which is what em means.
const emToPercent = (v) =>
  typeof v === 'string' && /^-?[\d.]+em$/.test(v) ? `${+(parseFloat(v) * 100).toFixed(2)}%` : v;

// Tokens Studio's box shadow: x, y, blur, spread, color and a type, per layer.
const studioShadow = (v) =>
  [v].flat().map((l) => ({
    x: remToPx(l.offsetX),
    y: remToPx(l.offsetY),
    blur: remToPx(l.blur),
    spread: remToPx(l.spread),
    color: l.color,
    type: 'dropShadow',
  }));

const remToPx = (v) =>
  typeof v === 'string' && /^-?[\d.]+r?em$/.test(v) ? `${parseFloat(v) * BASE_PX}px` : v;

// Push $type down to every token and convert values for Figma.
function prepare(node, inherited) {
  const type = node.$type ?? inherited;
  if (isToken(node)) {
    const out = { $type: type, $value: node.$value };
    if (type === 'fontFamily') out.$value = figmaFamily(node);
    else if (type === 'dimension') out.$value = remToPx(node.$value);
    else if (type === 'letterSpacing') out.$value = emToPercent(node.$value);
    else if (type === 'shadow' && typeof node.$value === 'object')
      out.$value = studioShadow(node.$value);
    if (node.$description) out.$description = node.$description;
    return out;
  }
  const out = {};
  for (const [k, v] of Object.entries(node)) {
    if (k === '$description') out.$description = v;
    else if (!k.startsWith('$')) out[k] = prepare(v, type);
  }
  return out;
}

const themed = (tier) => (theme === 'default' ? [] : jsonIn(`tokens/themes/${theme}/${tier}`));
const sets = {
  Primitives: prepare(mergeFiles([...jsonIn('tokens/primitive'), ...themed('primitive')])),
  Foundation: prepare(mergeFiles([...jsonIn('tokens/foundation'), ...themed('foundation')])),
};
const semantic = (surface) =>
  prepare(mergeFiles(['tokens/semantic/feedback.json', `tokens/semantic/surface-${surface}.json`]));
if (withSurfaces) for (const s of SURFACES) sets[`Semantic/${s}`] = semantic(s);
else sets.Semantic = semantic('default');
sets.Components = prepare(mergeFiles(jsonIn('tokens/component')));

// Check every reference resolves inside the file, so Figma gets no broken aliases.
const paths = new Set();
const refs = [];
function walk(node, path, set) {
  if (isToken(node)) {
    paths.add(path.join('.'));
    for (const m of String(node.$value).matchAll(/\{([^}]+)\}/g))
      refs.push([set, path.join('.'), m[1]]);
    return;
  }
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, [...path, k], set);
}
for (const [name, set] of Object.entries(sets)) walk(set, [], name);
const broken = refs.filter(([, , ref]) => !paths.has(ref));
if (broken.length) {
  console.error(
    `\nUnresolved references:\n  ${broken.map(([s, p, r]) => `${s}: ${p} → {${r}}`).join('\n  ')}\n`,
  );
  process.exit(1);
}

// Write Tokens Studio's own format (value, type, description, with its type names). Its file
// import can read the DTCG format ($value) as this format and import empty sets, so we never
// give it the choice.
const STUDIO_TYPES = {
  fontFamily: 'fontFamilies',
  fontWeight: 'fontWeights',
  shadow: 'boxShadow',
  // Tokens Studio has no motion types; it keeps these as plain values.
  duration: 'other',
  cubicBezier: 'other',
};
function toStudio(node) {
  if (isToken(node)) {
    const out = { value: node.$value, type: STUDIO_TYPES[node.$type] ?? node.$type };
    if (node.$description) out.description = node.$description;
    return out;
  }
  const out = {};
  // Group descriptions are left out: in this format a group holds only tokens and groups.
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) out[k] = toStudio(v);
  return out;
}

const order = Object.keys(sets);
const file = {
  ...Object.fromEntries(order.map((name) => [name, toStudio(sets[name])])),
  $themes: withSurfaces
    ? SURFACES.map((s) => ({
        id: `surface-${s}`,
        name: s,
        group: 'Surface',
        selectedTokenSets: Object.fromEntries(
          order.map((set) => [
            set,
            set === `Semantic/${s}`
              ? 'enabled'
              : set.startsWith('Semantic/')
                ? 'disabled'
                : 'source',
          ]),
        ),
      }))
    : [],
  $metadata: { tokenSetOrder: order },
};

await mkdir('figma', { recursive: true });
const out = `figma/tokens.${theme}${withSurfaces ? '.surfaces' : ''}.json`;
await writeFile(out, JSON.stringify(file, null, 2) + '\n');
console.log(
  `${out}: theme ${theme}, ${paths.size} tokens in ${order.length} sets (${order.join(', ')}).`,
);
