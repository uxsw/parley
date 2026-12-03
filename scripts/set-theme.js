// Sets the project's default theme.
//   npm run theme                     list themes and show the current default
//   npm run theme -- wireframe        make wireframe the default (others still switchable)
//   npm run theme -- wireframe --only compile only wireframe into the CSS
// Writes pilotlight.config.json, then rebuilds tokens and pilotlight.md.

import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const themes = [
  'default',
  ...readdirSync('tokens/themes', { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort(),
];
const path = 'pilotlight.config.json';
const config = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
const [name] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const only = process.argv.includes('--only');

if (!name) {
  const current = config.defaultTheme ?? 'default';
  console.log(`Themes: ${themes.map((t) => (t === current ? `${t} (default)` : t)).join(', ')}`);
  console.log('Set one with: npm run theme -- <name> [--only]');
  process.exit(0);
}
if (!themes.includes(name)) {
  console.error(`Unknown theme "${name}". Themes: ${themes.join(', ')}`);
  process.exit(1);
}

const next = { ...config, defaultTheme: name };
if (only) next.themes = [name];
else delete next.themes;
writeFileSync(path, JSON.stringify(next, null, 2) + '\n');
console.log(`Default theme: ${name}${only ? ' (only theme compiled)' : ''}.`);
execSync('npm run --silent tokens && npm run --silent ai-docs', { stdio: 'inherit' });
