import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

// Parley's website: docs/site-brief.md says what it's for, docs/site-first-slice.md how it's built.
// Storybook's build runs this too, and puts the result in its own folder: see .storybook/main.ts.
const dir = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: dir('.'),
  // Where the site lives while it's being built. Change it to '/' to move it to the main address,
  // which also lets search engines list it (see layouts/Page.astro). Storybook has to move first.
  base: '/next',
  outDir: dir('dist'),
  trailingSlash: 'always',
  integrations: [react()],
  devToolbar: { enabled: false },
  server: { port: 4321 },
});
