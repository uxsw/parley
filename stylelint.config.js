// Parley Stylelint config.
// 1. Class names must be prefixed BEM: pl-block, pl-block__element, pl-block--modifier.
// 2. Custom properties are public (--pl-*) or private to a component (--_button-*).
// 3. No hard-coded colours, spacing, radius, border widths or type values: use tokens.
// 4. Nest states, pseudo-elements and media queries; never build class names with & (&__x, &--x),
//    so every class name can be found by searching for it.
// 5. Components never read runtime variables directly: they go through Sass token modules
//    (fd., sem., or their own generated _<name>-tokens.scss). See docs/token-architecture.md.
const kebab = '[a-z0-9]+(?:-[a-z0-9]+)*';
const lengthUnits = ['px', 'rem', 'em'];

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: [
    'src/styles/abstracts/**',
    'src/components/**/_*-tokens.scss',
    'proposals/*/_tokens.scss',
  ],
  rules: {
    'selector-class-pattern': [
      `^pl-${kebab}(?:__${kebab})?(?:--${kebab})?$`,
      { message: (name) => `"${name}" must be prefixed BEM, e.g. pl-card__title--large` },
    ],
    'selector-disallowed-list': [
      ['/&[_-]/'],
      {
        message: () =>
          'Write BEM elements and modifiers as full class names (.pl-card__title), not &__title: it keeps them searchable',
      },
    ],
    'max-nesting-depth': [
      3,
      { ignoreAtRules: ['layer', 'media', 'supports', 'container', 'scope'] },
    ],
    'custom-property-pattern': [
      `^(pl-|_|radix-)${kebab}$`,
      {
        message: (name) =>
          `"${name}" must be public (--pl-…), private (--_component-…) or a Radix variable (--radix-…)`,
      },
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
  overrides: [
    {
      // The website isn't part of Parley, so its class names say so.
      files: ['www/src/**/*.scss'],
      rules: {
        'selector-class-pattern': [
          `^site-${kebab}(?:__${kebab})?(?:--${kebab})?$`,
          {
            message: (name) => `"${name}" must be prefixed BEM for the site, e.g. site-header__nav`,
          },
        ],
      },
    },
    {
      files: [
        'src/components/**/*.scss',
        'src/recipes/**/*.scss',
        'src/styles/base/**/*.scss',
        'proposals/**/*.scss',
      ],
      rules: {
        'declaration-property-value-disallowed-list': [
          {
            '/.*/': ['/var\\(--pl-/'],
            'font-weight': ['/^\\d+$/', 'bold', 'normal'],
            'line-height': ['/^[\\d.]+$/'],
          },
          {
            message:
              'Use a Sass token (tokens.$button-…, fd.$…, sem.$…), not a runtime var(--pl-…) or raw value',
          },
        ],
      },
    },
  ],
};
