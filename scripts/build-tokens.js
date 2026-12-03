// Builds Pilotlight's design tokens with Style Dictionary.
//
// Input:  W3C-format JSON in /tokens
//   primitive/*.json          raw values (palettes, scales)
//   semantic/feedback.json    status colours, the same on every surface
//   semantic/surface-*.json   colour roles, redefined for each surface
// Output (generated, do not edit by hand):
//   src/styles/generated/_tokens.scss  CSS custom properties in @layer pl.tokens
//   src/styles/generated/_maps.scss    Sass maps for loops (e.g. Stack gaps)
//   src/generated/tokens.json          flat token list for Storybook docs and AI tools
//
// The build fails if any colour pairing on any surface misses its WCAG 2.2 contrast target.

import { mkdir, readdir, writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';

const PREFIX = 'pl';
const SURFACES = ['default', 'subtle', 'inverse', 'brand'];

// [foreground, background, minimum ratio, why]
const CONTRAST_PAIRS = [
  ['color.text.default', 'color.background.default', 4.5, 'body text'],
  ['color.text.default', 'color.background.subtle', 4.5, 'body text on subtle areas'],
  ['color.text.subtle', 'color.background.default', 4.5, 'secondary text'],
  ['color.text.link', 'color.background.default', 4.5, 'link text'],
  ['color.border.strong', 'color.background.default', 3, 'form field boundaries (1.4.11)'],
  ['color.focus', 'color.background.default', 3, 'focus indicator (2.4.13)'],
  ['color.action.primary.text', 'color.action.primary.background', 4.5, 'primary action label'],
  [
    'color.action.primary.text',
    'color.action.primary.background-hover',
    4.5,
    'primary action label on hover',
  ],
  [
    'color.action.primary.background',
    'color.background.default',
    3,
    'primary action boundary (1.4.11)',
  ],
  ['color.feedback.info.text', 'color.feedback.info.background', 4.5, 'info message text'],
  ['color.feedback.success.text', 'color.feedback.success.background', 4.5, 'success message text'],
  ['color.feedback.warning.text', 'color.feedback.warning.background', 4.5, 'warning message text'],
  ['color.feedback.danger.text', 'color.feedback.danger.background', 4.5, 'danger message text'],
  ['color.feedback.info.border', 'color.feedback.info.background', 3, 'info message border'],
  [
    'color.feedback.success.border',
    'color.feedback.success.background',
    3,
    'success message border',
  ],
  [
    'color.feedback.warning.border',
    'color.feedback.warning.background',
    3,
    'warning message border',
  ],
  ['color.feedback.danger.border', 'color.feedback.danger.background', 3, 'danger message border'],
];

async function loadSurface(surface) {
  const sd = new StyleDictionary({
    source: [
      'tokens/primitive/**/*.json',
      'tokens/semantic/feedback.json',
      `tokens/semantic/surface-${surface}.json`,
    ],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: { css: { prefix: PREFIX, transforms: ['name/kebab'] } },
  });
  const { allTokens } = await sd.getPlatformTokens('css');
  return allTokens;
}

const isPrimitive = (t) => t.filePath.includes('/primitive/');
const isSurface = (t) => t.filePath.includes('/semantic/surface-');
const pathKey = (t) => t.path.join('.');

// Keep references as var() so the CSS reads like the JSON.
function cssValue(token, byPath) {
  const original = token.original.$value;
  const ref = typeof original === 'string' && original.match(/^\{([^}]+)\}$/);
  if (ref && byPath.has(ref[1])) return `var(--${byPath.get(ref[1]).name})`;
  return String(token.$value);
}

const declarations = (tokens, byPath) =>
  tokens.map((t) => `    --${t.name}: ${cssValue(t, byPath)};`).join('\n');

// WCAG relative luminance contrast for #rrggbb values.
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const surfaces = {};
for (const s of SURFACES) surfaces[s] = await loadSurface(s);

// Check every surface has the same set of semantic tokens.
const expected = surfaces.default.filter(isSurface).map(pathKey).sort().join();
for (const s of SURFACES) {
  if (surfaces[s].filter(isSurface).map(pathKey).sort().join() !== expected) {
    throw new Error(`Surface "${s}" does not define the same tokens as "default".`);
  }
}

// Contrast checks.
const failures = [];
const report = [];
for (const s of SURFACES) {
  const byPath = new Map(surfaces[s].map((t) => [pathKey(t), t]));
  for (const [fg, bg, min, why] of CONTRAST_PAIRS) {
    const ratio = contrast(byPath.get(fg).$value, byPath.get(bg).$value);
    const line = `${s.padEnd(8)} ${ratio.toFixed(2).padStart(5)}:1 (min ${min}) ${fg} on ${bg} — ${why}`;
    report.push(line);
    if (ratio < min) failures.push(line);
  }
}
if (failures.length) {
  console.error(`\nContrast check failed:\n${failures.join('\n')}\n`);
  process.exit(1);
}

// CSS custom properties.
const base = surfaces.default;
const baseByPath = new Map(base.map((t) => [pathKey(t), t]));
const blocks = [
  `  :root {\n${declarations(
    base.filter((t) => !isSurface(t)),
    baseByPath,
  )}\n  }`,
  ...SURFACES.map((s) => {
    const byPath = new Map(surfaces[s].map((t) => [pathKey(t), t]));
    const selector =
      s === 'default' ? `:root,\n  [data-surface='default']` : `[data-surface='${s}']`;
    return `  ${selector} {\n${declarations(surfaces[s].filter(isSurface), byPath)}\n  }`;
  }),
];
const header = '// Generated by scripts/build-tokens.js from /tokens. Do not edit.\n';
const css = `${header}\n@layer pl.tokens {\n${blocks.join('\n\n')}\n}\n`;

// Sass maps for loops.
const group = (name) =>
  base
    .filter((t) => t.path[0] === name)
    .map((t) => `  '${t.path.slice(1).join('-')}': var(--${t.name}),`);
const maps = `${header}\n$space: (\n${group('space').join('\n')}\n);\n\n$radius: (\n${group('radius').join('\n')}\n);\n`;

// Flat JSON for docs and AI tools.
const docs = {
  surfaces: SURFACES,
  tokens: base.map((t) => ({
    name: `--${t.name}`,
    path: pathKey(t),
    type: t.$type,
    tier: isPrimitive(t) ? 'primitive' : 'semantic',
    description: t.$description ?? '',
    ...(isSurface(t)
      ? {
          values: Object.fromEntries(
            SURFACES.map((s) => [s, surfaces[s].find((x) => pathKey(x) === pathKey(t)).$value]),
          ),
          references: Object.fromEntries(
            SURFACES.map((s) => [
              s,
              surfaces[s].find((x) => pathKey(x) === pathKey(t)).original.$value,
            ]),
          ),
        }
      : {
          value: t.$value,
          reference:
            typeof t.original.$value === 'string' && t.original.$value.startsWith('{')
              ? t.original.$value
              : undefined,
        }),
  })),
};

await mkdir('src/styles/generated', { recursive: true });
await mkdir('src/generated', { recursive: true });
await writeFile('src/styles/generated/_tokens.scss', css);
await writeFile('src/styles/generated/_maps.scss', maps);
await writeFile('src/generated/tokens.json', JSON.stringify(docs, null, 2) + '\n');

const files = await readdir('tokens', { recursive: true });
console.log(
  `Tokens built: ${base.length} tokens from ${files.filter((f) => f.endsWith('.json') && !f.includes('$')).length} files, ` +
    `${SURFACES.length} surfaces, ${report.length} contrast checks passed.`,
);
if (process.argv.includes('--report')) console.log(report.join('\n'));
