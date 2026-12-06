import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  // Serves brand/favicon.svg at the root, so the playground tab shows the Pilotlight mark.
  publicDir: fileURLToPath(new URL('../brand', import.meta.url)),
  plugins: [react()],
});
