// Pre-commit hook (installed by simple-git-hooks on npm install).
// 1. Refuses commits that edit generated files by hand: change the source instead. A generated file
//    that matches a fresh build is fine on its own.
// 2. Rebuilds tokens, parley.md and the Figma token file, and adds them to the commit.
// 3. Formats the staged files with Prettier, so CI's format check doesn't fail on push.
// 4. Reminds you if the branch name doesn't match the work (scripts/check-branch.js). Never refuses.

import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const GENERATED = [
  'src/styles/abstracts',
  'src/generated',
  'parley.md',
  'src/components/*/_*-tokens.scss',
  'proposals/*/_tokens.scss',
  'figma/tokens.json',
];
const SOURCES = [
  'tokens',
  'icons',
  'parley.config.json',
  'scripts',
  'src/components/*/*.guidance.md',
  'src/components/*/*.tsx',
  'src/recipes/*/*.guidance.md',
  'src/recipes/*/*.tsx',
  'proposals/*/tokens.json',
];

const sh = (cmd) =>
  execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
const changed = (paths) =>
  sh(`git diff --cached --name-only -- ${paths.map((p) => `'${p}'`).join(' ')}`);

const build = () =>
  execSync('npm run --silent tokens && npm run --silent ai-docs && npm run --silent figma:tokens', {
    stdio: 'inherit',
  });

const generatedEdits = changed(GENERATED).split('\n').filter(Boolean);
const suspects = generatedEdits.length && !changed(SOURCES) ? generatedEdits : [];
const before = new Map(suspects.filter(existsSync).map((f) => [f, readFileSync(f)]));
build();
// No source changed, so what's staged should be exactly what the build has just written.
const byHand = suspects.filter((f) => sh(`git diff --name-only -- '${f}'`));
if (byHand.length) {
  for (const f of byHand) if (before.has(f)) writeFileSync(f, before.get(f));
  console.error(
    `\nThese generated files don't match what the build makes, so they look edited by hand:\n  ${byHand.join('\n  ')}\n\n` +
      'Make the change in /tokens (or the guidance file) instead, then commit again.\n' +
      'Your edits have been left in place.\n',
  );
  process.exit(1);
}

execSync(`git add -- ${GENERATED.map((p) => `'${p}'`).join(' ')}`, { stdio: 'inherit' });

// A reminder, never a refusal: say so if this commit leaves Figma behind.
if (changed(['tokens', 'figma/synced.json']))
  execSync('npm run --silent figma:sync -- status', { stdio: 'inherit' });

// Format staged files. A file with unstaged changes too is only checked, not rewritten, so
// work you haven't staged never slips into the commit.
// -z gives raw, NUL-separated paths. Without it git quotes paths with non-ASCII characters
// (such as the em dash in the outline doc's name), and Prettier can't find them.
const paths = (out) => out.split('\0').filter(Boolean);
const staged = paths(sh('git diff --cached --name-only -z --diff-filter=ACMR'));
const unstaged = new Set(paths(sh('git diff --name-only -z')));
const quote = (files) => files.map((f) => `'${f.replace(/'/g, `'\\''`)}'`).join(' ');
const toFormat = staged.filter((f) => !unstaged.has(f));
const toCheck = staged.filter((f) => unstaged.has(f));
if (toFormat.length) {
  execSync(`npx prettier --write --ignore-unknown --log-level warn ${quote(toFormat)}`, {
    stdio: 'inherit',
  });
  execSync(`git add -- ${quote(toFormat)}`, { stdio: 'inherit' });
}
if (toCheck.length) {
  try {
    execSync(`npx prettier --check --ignore-unknown --log-level warn ${quote(toCheck)}`, {
      stdio: 'inherit',
    });
  } catch {
    console.error(
      '\nThese files are partly staged and need formatting. Run `npm run format`, stage them, ' +
        'and commit again.\n',
    );
    process.exit(1);
  }
}

// Last, so it isn't lost above other output.
execSync('node scripts/check-branch.js', { stdio: 'inherit' });
