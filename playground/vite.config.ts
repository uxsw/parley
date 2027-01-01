import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { CSS_TARGET } from '../scripts/css-target.js';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  // Serves brand/favicon.svg at the root, so the playground tab shows the Parley mark.
  publicDir: fileURLToPath(new URL('../brand', import.meta.url)),
  plugins: [react()],
  build: { cssTarget: CSS_TARGET },
});
