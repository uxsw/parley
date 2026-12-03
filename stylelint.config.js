// Pilotlight Stylelint config.
// 1. Class names must be prefixed BEM: pl-block, pl-block__element, pl-block--modifier.
// 2. No hard-coded colours, spacing, radius, border widths or type values: use tokens.
const kebab = '[a-z0-9]+(?:-[a-z0-9]+)*';
const lengthUnits = ['px', 'rem', 'em'];

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: ['src/styles/generated/**'],
  rules: {
    'selector-class-pattern': [
      `^pl-${kebab}(?:__${kebab})?(?:--${kebab})?$`,
      { message: (name) => `"${name}" must be prefixed BEM, e.g. pl-card__title--large` },
    ],
    'custom-property-pattern': [
      `^pl-${kebab}$`,
      { message: (name) => `"--${name}" must start with --pl-` },
    ],

    // Colours come from tokens only.
    'color-no-hex': [true, { message: 'Use a colour token, e.g. var(--pl-color-text-default)' }],
    'color-named': ['never', { message: 'Use a colour token, e.g. var(--pl-color-text-default)' }],
    'function-disallowed-list': [
      ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color'],
      { message: 'Use a colour token, e.g. var(--pl-color-text-default)' },
    ],

    // Spacing, radius, borders and type sizes come from tokens only.
    'declaration-property-unit-disallowed-list': [
      {
        '/^(margin|padding|gap|row-gap|column-gap|inset)/': lengthUnits,
        '/^(top|right|bottom|left)$/': lengthUnits,
        '/radius$/': lengthUnits,
        '/^border(-(top|right|bottom|left|block|inline))?(-width)?$/': lengthUnits,
        '/^outline(-width|-offset)?$/': lengthUnits,
        'font-size': lengthUnits,
      },
      {
        message: 'Use a token, e.g. var(--pl-space-4), var(--pl-radius-md), var(--pl-font-size-md)',
      },
    ],
    'declaration-property-value-disallowed-list': [
      { 'font-weight': ['/^\\d+$/', 'bold', 'normal'], 'line-height': ['/^[\\d.]+$/'] },
      { message: 'Use a token, e.g. var(--pl-font-weight-bold), var(--pl-line-height-normal)' },
    ],
  },
};
