// Pre-commit hook (installed by simple-git-hooks on npm install).
// 1. Refuses commits that edit generated files by hand: change the source instead.
// 2. Rebuilds tokens, parley.md and the default Figma token file, and adds them to the commit.
// 3. Formats the staged files with Prettier, so CI's format check doesn't fail on push.
// 4. Reminds you if the branch name doesn't match the work (scripts/check-branch.js). Never refuses.

import { execSync } from 'node:child_process';

const GENERATED = [
  'src/styles/abstracts',
  'src/generated',
  'parley.md',
  'src/components/*/_*-tokens.scss',
  'proposals/*/_tokens.scss',
  'figma/tokens.default.json',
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

const generatedEdits = changed(GENERATED);
if (generatedEdits && !changed(SOURCES)) {
  console.error(
    `\nThese files are generated and were edited by hand:\n  ${generatedEdits.split('\n').join('\n  ')}\n\n` +
      'Make the change in /tokens (or the guidance file) instead, then commit again.\n' +
      'Your edits have been left in place.\n',
  );
  process.exit(1);
}

execSync(
  'npm run --silent tokens && npm run --silent ai-docs && npm run --silent figma:tokens -- default',
  {
    stdio: 'inherit',
  },
);
execSync(`git add -- ${GENERATED.map((p) => `'${p}'`).join(' ')}`, { stdio: 'inherit' });

// A reminder, never a refusal: say so if this commit leaves Figma behind.
if (changed(['tokens', 'figma/synced.default.json']))
  execSync('npm run --silent figma:sync -- status --theme=default', { stdio: 'inherit' });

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
