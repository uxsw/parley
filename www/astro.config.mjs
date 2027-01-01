import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import { CSS_TARGET } from '../scripts/css-target.js';

// Parley's website: docs/site-brief.md says what it's for, docs/site-first-slice.md how it's built.
// npm run build:live puts it at the top of the live site, with Storybook in /storybook/.
const dir = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: dir('.'),
  outDir: dir('dist'),
  trailingSlash: 'always',
  integrations: [react()],
  vite: { build: { cssTarget: CSS_TARGET } },
  devToolbar: { enabled: false },
  server: { port: 4321 },
});
