import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// Pages of the live site that aren't Storybook. Storybook's build runs this too, so they always
// ship together: see .storybook/main.ts.
const dir = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Components with a docs page, so the 404 page can guess which one a mistyped address meant.
const components = readdirSync(dir('../src/components')).filter((name) =>
  existsSync(dir(`../src/components/${name}/${name}.mdx`)),
);

export default defineConfig({
  root: dir('.'),
  // Absolute, because a 404 page is served at whatever address was asked for, however deep.
  base: '/',
  // Serves the favicon while working on the page. In the build, Storybook has already copied it.
  publicDir: dir('../brand'),
  define: { __COMPONENTS__: JSON.stringify(components) },
  build: {
    outDir: dir('../storybook-static'),
    emptyOutDir: false,
    copyPublicDir: false,
    assetsDir: 'site-assets',
    rolldownOptions: { input: dir('404.html') },
  },
  server: { port: 5174 },
});
