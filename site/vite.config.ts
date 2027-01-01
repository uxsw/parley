import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { CSS_TARGET } from '../scripts/css-target.js';

// Pages of the live site that aren't the website (www/) or Storybook. npm run build:live puts all
// three in one folder, live-site/, so they always ship together.
const dir = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Components with a docs page, so the 404 page can guess which one a mistyped address meant.
const components = readdirSync(dir('../src/components')).filter((name) =>
  existsSync(dir(`../src/components/${name}/${name}.mdx`)),
);

// While working on the pages, answers /api/ask and /mcp the way Vercel does online. Put
// ANTHROPIC_API_KEY and ASK_PASSWORD in .env.local for written answers; without them the search page shows sources only.
const api = (): Plugin => ({
  name: 'parley-api',
  apply: 'serve',
  configureServer(server) {
    const env = loadEnv('development', dir('..'), ['ANTHROPIC_', 'ASK_']);
    for (const name of ['ANTHROPIC_API_KEY', 'ASK_PASSWORD'])
      if (env[name]) process.env[name] = env[name];
    server.middlewares.use(async (req, res, next) => {
      const { respond } = await import('../mcp/node.js');
      if (!(await respond(req, res, 'http://localhost'))) next();
    });
  },
});

// The AI guidelines, so any AI tool can be given one link: <site>/parley.md.
const guidelines = (): Plugin => ({
  name: 'parley-guidelines',
  apply: 'build',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'parley.md',
      source: readFileSync(dir('../parley.md'), 'utf8'),
    });
  },
});

export default defineConfig({
  root: dir('.'),
  // Absolute, because a 404 page is served at whatever address was asked for, however deep.
  base: '/',
  // The favicon and logos, copied to the top of the live site.
  publicDir: dir('../brand'),
  plugins: [react(), api(), guidelines()],
  define: { __COMPONENTS__: JSON.stringify(components) },
  build: {
    outDir: dir('../live-site'),
    emptyOutDir: false,
    cssTarget: CSS_TARGET,
    assetsDir: 'site-assets',
    rolldownOptions: { input: [dir('404.html'), dir('search.html')] },
  },
  server: { port: 5174 },
});
