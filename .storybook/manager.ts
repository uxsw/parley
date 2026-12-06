import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
// The same self-hosted IBM Plex the stories use (see preview.tsx).
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import primitives from '../tokens/primitive/color.json';
import typography from '../tokens/primitive/typography.json';

// Storybook's own frame (sidebar, toolbar, tabs) in Pilotlight's brand.
// Colours come from the primitive palette, so they follow it if it changes.
const { brand, neutral } = primitives.color;
const ink = neutral['950'].$value;
const ember = brand['600'].$value;
const sans = typography['font-family'].sans.$value;
const mono = typography['font-family'].mono.$value;

// The Ignition mark (brand/pilotlight-mark.svg) and the name in IBM Plex Sans SemiBold.
// An HTML title rather than an image file, until the wordmark is outlined in Figma.
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true"><path d="M51.92 30.26A20 20 0 1 1 33.74 12.08" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><circle cx="46.14" cy="17.86" r="5" fill="${ember}"/></svg>`;
const brandTitle = `<span style="display: inline-flex; align-items: center; gap: 8px; font: 600 18px/1 ${sans}; letter-spacing: -0.01em; color: ${ink}">${mark}Pilotlight</span>`;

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
