// The token file format: the Design Tokens Community Group (DTCG) specification, version 2025.10.
// https://www.designtokens.org/tr/2025.10/format/
//
// Token files hold values as the spec defines them: { "value": 0.25, "unit": "rem" }, a colour as a
// colour space and components, a font stack as a list. Parley's scripts work with CSS-style values
// ("0.25rem", "#fbfaf9"), so every script that reads a token file passes it through toCssValues,
// and anything that writes one uses toDtcgColor. checkFormat finds what the spec doesn't allow.
//
// The spec has no em unit. A size relative to the text is a plain number, with what it means in
// $extensions, the spec's place for details other tools can ignore:
//   { "$type": "number", "$value": -0.02,
//     "$extensions": { "uk.co.parley": { "type": "letterSpacing", "unit": "em" } } }

export const EXT = 'uk.co.parley';

const TYPES = new Set([
  'color',
  'dimension',
  'fontFamily',
  'fontWeight',
  'duration',
  'cubicBezier',
  'number',
  'strokeStyle',
  'border',
  'transition',
  'shadow',
  'gradient',
  'typography',
]);
const UNITS = { dimension: ['px', 'rem'], duration: ['ms', 's'] };
const EM_TYPES = ['letterSpacing', 'dimension'];
const LENGTHS = ['offsetX', 'offsetY', 'blur', 'spread'];

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNumber = (v) => typeof v === 'number' && Number.isFinite(v);
const refOf = (v) => (typeof v === 'string' ? /^\{([^{}]+)\}$/.exec(v)?.[1] : undefined);
const emOf = (node) => node.$extensions?.[EXT]?.unit === 'em';

// ---- Colours. Components are 0 to 1; hex is the spec's optional fallback, kept because it's what
// people recognise. checkFormat makes sure the two agree.

const byte = (n) =>
  Math.round(n * 255)
    .toString(16)
    .padStart(2, '0');
const hex6 = (color) => `#${color.components.map(byte).join('')}`;
const toHex = (color) => hex6(color) + ((color.alpha ?? 1) < 1 ? byte(color.alpha) : '');

// "#1c1916" or "#1c191673" as a DTCG colour.
export function toDtcgColor(hex) {
  const [r, g, b, a] = hex
    .slice(1)
    .match(/../g)
    .map((x) => +(parseInt(x, 16) / 255).toFixed(4));
  return {
    colorSpace: 'srgb',
    components: [r, g, b],
    ...(a !== undefined && a < 1 && { alpha: a }),
    hex: hex.slice(0, 7).toLowerCase(),
  };
}

// ---- Reading: DTCG to CSS-style values

const family = (name) => (/^-?[a-z_][\w-]*$/i.test(name) ? name : `'${name}'`);

function cssValue(value) {
  if (Array.isArray(value))
    return value.every((v) => typeof v === 'string')
      ? value.map(family).join(', ')
      : value.map(cssValue);
  if (!isObject(value)) return value;
  if ('colorSpace' in value) return toHex(value);
  if ('unit' in value) return `${value.value}${value.unit}`;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cssValue(v)]));
}

export function toCssValues(node) {
  if (!isObject(node)) return node;
  if (!('$value' in node))
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [k, k.startsWith('$') ? v : toCssValues(v)]),
    );
  const out = { ...node, $value: cssValue(node.$value) };
  if (emOf(node)) {
    out.$type = node.$extensions[EXT].type;
    if (isNumber(node.$value)) out.$value = `${node.$value}em`;
  }
  return out;
}

// ---- Checking

function valueProblem(value, type, ref = () => undefined) {
  if (refOf(value)) return ref(refOf(value), type);
  switch (type) {
    case 'color': {
      if (!isObject(value)) return 'a colour must be an object with colorSpace and components';
      if (value.colorSpace !== 'srgb') return 'Parley colours must use the srgb colour space';
      const c = value.components;
      if (!Array.isArray(c) || c.length !== 3 || !c.every((n) => isNumber(n) && n >= 0 && n <= 1))
        return 'components must be three numbers from 0 to 1';
      const { alpha = 1 } = value;
      if (!isNumber(alpha) || alpha < 0 || alpha > 1) return 'alpha must be a number from 0 to 1';
      if (value.hex !== hex6(value)) {
        const fix = /^#[0-9a-f]{6}$/i.test(value.hex ?? '')
          ? `. For ${value.hex}, components are [${toDtcgColor(value.hex).components.join(', ')}]`
          : '';
        return `hex is ${value.hex ?? 'missing'} but components make ${hex6(value)}${fix}`;
      }
      return;
    }
    case 'dimension':
    case 'duration':
      if (!isObject(value) || !isNumber(value.value) || !UNITS[type].includes(value.unit))
        return `a ${type} must look like { "value": 1, "unit": "${UNITS[type].join('" or "')}" }`;
      return;
    case 'number':
      return isNumber(value) ? undefined : 'must be a number';
    case 'fontWeight':
      return isNumber(value) && value >= 1 && value <= 1000
        ? undefined
        : 'a font weight must be a number from 1 to 1000';
    case 'fontFamily':
      if (typeof value === 'string' && !/[,'"]/.test(value)) return;
      return Array.isArray(value) &&
        value.length &&
        value.every((v) => typeof v === 'string' && !/[,'"]/.test(v))
        ? undefined
        : 'a font family must be one name or a list of names, without quotes or commas inside them';
    case 'cubicBezier':
      return Array.isArray(value) &&
        value.length === 4 &&
        value.every(isNumber) &&
        [value[0], value[2]].every((x) => x >= 0 && x <= 1)
        ? undefined
        : 'an easing must be four numbers, with the first and third from 0 to 1';
    case 'shadow':
      for (const layer of [value].flat()) {
        if (!isObject(layer)) return 'each shadow layer must be an object';
        const problem =
          valueProblem(layer.color, 'color', ref) ??
          LENGTHS.map((k) => valueProblem(layer[k], 'dimension', ref)).find(Boolean);
        if (problem) return `in a shadow, ${problem}`;
      }
      return;
    default:
      return `Parley's build can't write ${type} tokens yet`;
  }
}

// files: { 'tokens/primitive/color.json': parsed JSON }. Returns a list of problems.
export function checkFormat(files) {
  const problems = [];
  const tokens = [];
  const walk = (file, node, path, inherited) => {
    const type = node.$type ?? inherited;
    if ('$value' in node) tokens.push({ file, node, type, path: path.join('.') });
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$')) continue;
      const at = [...path, key].join('.');
      if (/[{}.]/.test(key)) problems.push(`${file}: ${at}: names can't contain { } or .`);
      if ('$value' in node) problems.push(`${file}: ${at}: a token can't hold other tokens`);
      if (isObject(child)) walk(file, child, [...path, key], type);
      else problems.push(`${file}: ${at}: must be a token or a group`);
    }
  };
  for (const [file, json] of Object.entries(files)) walk(file, json, [], undefined);

  // A type with its em meaning, so a link can't quietly turn letter spacing into a plain number.
  const kind = ({ node, type }) =>
    emOf(node) ? `${type} (${node.$extensions[EXT].type}, em)` : type;
  const kinds = new Map(tokens.map((t) => [t.path, kind(t)]));
  for (const t of tokens) {
    const say = (problem) => problems.push(`${t.file}: ${t.path}: ${problem}`);
    if (!t.type) {
      say('has no $type');
      continue;
    }
    if (!TYPES.has(t.type)) {
      say(`"${t.type}" isn't a DTCG type`);
      continue;
    }
    if (emOf(t.node) && (t.type !== 'number' || !EM_TYPES.includes(t.node.$extensions[EXT].type)))
      say(`an em value must be a number, with ${EM_TYPES.join(' or ')} as its ${EXT} type`);
    const problem = valueProblem(t.node.$value, t.type, (ref, type) => {
      if (!kinds.has(ref)) return `links to {${ref}}, which doesn't exist`;
      const own = type === t.type ? kind(t) : type;
      if (kinds.get(ref) !== own) return `is a ${own} but links to {${ref}}, a ${kinds.get(ref)}`;
    });
    if (problem) say(problem);
  }
  return problems;
}
