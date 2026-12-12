import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
// The same self-hosted typefaces the stories use (see preview.tsx).
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import primitives from '../tokens/primitive/color.json';
import typography from '../tokens/primitive/typography.json';

// Storybook's own frame (sidebar, toolbar, tabs) in Parley's brand.
// Colours come from the primitive palette, so they follow it if it changes.
const { brand, neutral } = primitives.color;
const ink = neutral['950'].$value;
const ember = brand['600'].$value;
const sans = typography['font-family'].sans.$value;
const heading = typography['font-family'].heading.$value;
const mono = typography['font-family'].mono.$value;

// The parrot mark (brand/parley-mark-colour.svg) and the name in Bricolage Grotesque SemiBold.
// An HTML title rather than an image file, until the wordmark is outlined in Figma.
const mark = `<svg width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><path class="head" d="M89.95,5c-83.2,0 -83.2,130 -83.2,150h83.2v-22.53c0,0 -64.45,-3.47 -60.2,-69.47c1.5,-23.31 22,-55 60.2,-58z" fill="${ink}"/><path class="eye" d="M53.87 56.27a12 12 0 1 0 24 0a12 12 0 1 0 -24 0ZM56.17 55.08a7.36 7.36 0 1 0 14.72 0a7.36 7.36 0 1 0 -14.72 0Z" fill-rule="evenodd" fill="${ink}"/><path class="beak" d="M89.95,5c35.36,0 63.3,33 63.3,63c0,30 -14.78,42.33 -14.78,42.33c0,-42.33 -28.22,-36.33 -48.52,-23.18zM89.95,132.47c0,0 14.3,0 25.05,-6.55c6.52,-3.98 9.58,-10.69 12.53,-22.45c-12.53,9.69 -16.52,-15.48 -37.58,-18.37z" fill="${ember}"/></svg>`;
const brandTitle = `<span style="display: inline-flex; align-items: center; gap: 8px; font: 600 18px/1 ${heading}; letter-spacing: -0.01em; color: ${ink}">${mark}Parley</span>`;

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle,
    brandUrl: '/',
    brandTarget: '_self',
    colorPrimary: ember,
    colorSecondary: ember,
    textColor: ink,
    fontBase: sans,
    fontCode: mono,
  }),
});
