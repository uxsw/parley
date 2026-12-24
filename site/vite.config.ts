import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

// Pages of the live site that aren't Storybook. Storybook's build runs this too, so they always
// ship together: see .storybook/main.ts.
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

export default defineConfig({
  root: dir('.'),
  // Absolute, because a 404 page is served at whatever address was asked for, however deep.
  base: '/',
  // Serves the favicon while working on the page. In the build, Storybook has already copied it.
  publicDir: dir('../brand'),
  plugins: [react(), api()],
  define: { __COMPONENTS__: JSON.stringify(components) },
  build: {
    outDir: dir('../storybook-static'),
    emptyOutDir: false,
    copyPublicDir: false,
    assetsDir: 'site-assets',
    rolldownOptions: { input: [dir('404.html'), dir('search.html')] },
  },
  server: { port: 5174 },
});
