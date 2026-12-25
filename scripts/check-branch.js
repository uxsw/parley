// Reminds you when a branch name doesn't match the work on it. Never fails: deciding what a piece
// of work mainly is takes judgement, so this only speaks up about clear-cut cases.
// The types are explained in CLAUDE.md, under Branches and pull requests.
//
// Usage: node scripts/check-branch.js [--ci]
//   (no flag)   on commit: the branch you're on and the staged files. Run by scripts/precommit.js
//   --ci        on a pull request: its branch and everything it changes

import { execFileSync } from 'node:child_process';

const TYPES = ['feature', 'fix', 'docs', 'chore'];
const ci = process.argv.includes('--ci');

const git = (...args) => {
  try {
    return execFileSync('git', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
};

// On a pull request, CI checks out a merge of the branch into main, so HEAD^1 is main.
const diff = ci ? ['diff', 'HEAD^1', 'HEAD'] : ['diff', '--cached'];
const files = (...filter) =>
  git(...diff, '--name-only', '-z', ...filter)
    .split('\0')
    .filter(Boolean);

const branch = ci ? process.env.GITHUB_HEAD_REF : git('branch', '--show-current');
// No branch name means a rebase or similar is under way.
if (!branch || branch === 'main') process.exit(0);

const type = branch.includes('/') ? branch.split('/')[0] : '';
const rest = branch.slice(type ? type.length + 1 : 0);
const isFirstCommit = git('rev-list', '--count', 'main..HEAD') === '0';

const newComponent = files('--diff-filter=A')
  .map((file) => file.match(/^src\/(?:components|recipes)\/([^/]+)\/\1\.tsx$/)?.[1])
  .find(Boolean);
const productFile = files().find(
  (file) => /^(src|tokens|icons)\//.test(file) && !/\.(mdx?|stories\.tsx)$/.test(file),
);

let problem;
let suggestion = `<type>/${rest}`;
if (!TYPES.includes(type)) {
  // Said once, when the branch is still easy to rename.
  if (ci || isFirstCommit)
    problem = `"${branch}" doesn't start with a type of work (${TYPES.map((t) => `${t}/`).join(', ')}).`;
} else if (newComponent && type !== 'feature') {
  problem = `"${branch}" adds a new component, ${newComponent}, which is usually feature/ work.`;
  suggestion = `feature/${rest}`;
} else if (type === 'docs' && productFile) {
  problem = `"${branch}" is named as docs, but changes more than words (${productFile}).`;
}

if (problem && ci) {
  console.log(
    `::warning title=Check the branch name::${problem} No need to rename it now: make sure the pull request title says what the work is.`,
  );
} else if (problem) {
  console.log(
    `\nCheck the branch name: ${problem}\n` +
      `If you haven't published it yet, rename it with: git branch -m "${suggestion}"\n` +
      'This is only a reminder. Your commit goes ahead either way.\n',
  );
}
