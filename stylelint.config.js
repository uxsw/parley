// Pilotlight Stylelint config.
// Class names must be prefixed BEM: pl-block, pl-block__element, pl-block--modifier.
const kebab = '[a-z0-9]+(?:-[a-z0-9]+)*';

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    'selector-class-pattern': [
      `^pl-${kebab}(?:__${kebab})?(?:--${kebab})?$`,
      { message: (name) => `"${name}" must be prefixed BEM, e.g. pl-card__title--large` },
    ],
    'custom-property-pattern': [
      `^pl-${kebab}$`,
      { message: (name) => `"--${name}" must start with --pl-` },
    ],
    // TODO (Foundations phase): once tokens exist, ban hard-coded values in components,
    // e.g. with stylelint-declaration-strict-value for color, spacing and radius.
  },
};
