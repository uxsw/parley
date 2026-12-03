// Pre-commit hook (installed by simple-git-hooks on npm install).
// 1. Refuses commits that edit generated files by hand: change the source instead.
// 2. Rebuilds tokens and pilotlight.md and adds them to the commit.

import { execSync } from 'node:child_process';

const GENERATED = [
  'src/styles/abstracts',
  'src/generated',
  'pilotlight.md',
  'src/components/*/_*-tokens.scss',
];
const SOURCES = [
  'tokens',
  'pilotlight.config.json',
  'scripts',
  'src/components/*/*.guidance.md',
  'src/components/*/*.tsx',
];

const sh = (cmd) =>
  execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
const changed = (paths) =>
  sh(`git diff --cached --name-only -- ${paths.map((p) => `'${p}'`).join(' ')}`);

const generatedEdits = changed(GENERATED);
if (generatedEdits && !changed(SOURCES)) {
  console.error(
    `\nThese files are generated and were edited by hand:\n  ${generatedEdits.split('\n').join('\n  ')}\n\n` +
      'Make the change in /tokens (or the guidance file) instead, then commit again.\n' +
      'Your edits have been left in place.\n',
  );
  process.exit(1);
}

execSync('npm run --silent tokens && npm run --silent ai-docs', { stdio: 'inherit' });
execSync(`git add -- ${GENERATED.map((p) => `'${p}'`).join(' ')}`, { stdio: 'inherit' });
