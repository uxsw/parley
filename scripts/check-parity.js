// Parity check: every component has all its parts, so design, code and docs stay in step.
// For each folder in src/components/<Name>/ it checks for:
//   <Name>.tsx, <Name>.stories.tsx, <Name>.mdx, <Name>.guidance.md (with required fields and sections),
//   _<name>.scss, @use'd in parley.scss, and an export in src/index.ts.
// If tokens/component/<name>.json exists, _<name>.scss must take every value from its generated
// _<name>-tokens.scss (no fd./sem. imports), so everything it uses is also a Figma variable.
// Recipes in src/recipes/<Name>/ need the same, but must have no tokens of their own.
// The guidance figma field becomes a URL once the Figma component exists.
// It checks that docs/skills.md lists every skill in .claude/skills/, and no others.
// It also checks design proposals in proposals/<slug>/ (see the Proposals section below).

import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';

const REQUIRED_FIELDS = ['name', 'status', 'summary', 'css', 'react', 'figma'];
const REQUIRED_SECTIONS = ['When to use', 'When not to use', 'Accessibility', 'Examples'];
const RECIPE_SECTIONS = ["What it's made of", 'Content'];

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const entry = await readFile('src/styles/parley.scss', 'utf8');
const index = await readFile('src/index.ts', 'utf8');
const foldersIn = async (dir) =>
  (await readdir(dir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
const names = await foldersIn('src/components');
const recipes = await foldersIn('src/recipes');

let errors = 0;
const rows = [];
for (const [kind, name] of [
  ...names.map((n) => ['components', n]),
  ...recipes.map((n) => ['recipes', n]),
]) {
  const isRecipe = kind === 'recipes';
  if (isRecipe && name === recipes[0]) rows.push('\nRecipes');
  const dir = `src/${kind}/${name}`;
  const problems = [];
  const notes = [];
  for (const f of [`${name}.tsx`, `${name}.stories.tsx`, `${name}.mdx`, `${name}.guidance.md`]) {
    if (!existsSync(`${dir}/${f}`)) problems.push(`missing ${f}`);
  }
  const slug = kebab(name);
  const partialPath = `${dir}/_${slug}.scss`;
  if (!existsSync(partialPath)) problems.push(`missing _${slug}.scss`);
  else {
    if (!entry.includes(`@use '../${kind}/${name}/${slug}'`)) {
      problems.push(`_${slug}.scss not @use'd in src/styles/parley.scss`);
    }
    if (!isRecipe && existsSync(`tokens/component/${slug}.json`)) {
      const scss = await readFile(partialPath, 'utf8');
      if (!scss.includes(`@use '${slug}-tokens'`))
        problems.push(`_${slug}.scss does not use _${slug}-tokens.scss`);
      if (/@use '[^']*abstracts\//.test(scss)) {
        problems.push(
          `_${slug}.scss imports abstracts directly: add the value to tokens/component/${slug}.json`,
        );
      }
    }
  }
  // A recipe arranges components, and gets its look from them. See docs/recipes.md.
  if (isRecipe) {
    if (existsSync(`tokens/component/${slug}.json`))
      problems.push('has tokens of its own: they belong to one of the components it uses');
    if (existsSync(`${dir}/${name}.tsx`)) {
      const source = await readFile(`${dir}/${name}.tsx`, 'utf8');
      if (!source.includes("from '../../components/")) problems.push('uses no Parley components');
    }
  }
  if (!new RegExp(`export \\{[^}]*\\b${name}\\b[^}]*\\} from`).test(index))
    problems.push('not exported from src/index.ts');

  if (existsSync(`${dir}/${name}.guidance.md`)) {
    const raw = await readFile(`${dir}/${name}.guidance.md`, 'utf8');
    const front = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const fields = Object.fromEntries(
      front.split('\n').map((l) => [l.split(':')[0].trim(), l.slice(l.indexOf(':') + 1).trim()]),
    );
    for (const f of REQUIRED_FIELDS) if (!fields[f]) problems.push(`guidance missing "${f}"`);
    if (fields.name && fields.name !== name)
      problems.push(`guidance name "${fields.name}" ≠ folder "${name}"`);
    for (const s of [...REQUIRED_SECTIONS, ...(isRecipe ? RECIPE_SECTIONS : [])])
      if (!raw.includes(`## ${s}`)) problems.push(`guidance missing "## ${s}"`);
    if (fields.figma && !fields.figma.startsWith('https://'))
      notes.push('Figma component not linked yet');
  }

  errors += problems.length;
  rows.push(
    `${problems.length ? '✖' : '✔'} ${name}${notes.length ? `  (${notes.join('; ')})` : ''}`,
  );
  for (const p of problems) rows.push(`    ${p}`);
}

// Tokens Studio must know about every token file, or Figma won't get its variables.
const metadata = JSON.parse(await readFile('tokens/$metadata.json', 'utf8')).tokenSetOrder;
const themes = JSON.parse(await readFile('tokens/$themes.json', 'utf8'));
const componentTheme = themes.find((t) => t.id === 'components')?.selectedTokenSets ?? {};
for (const file of (await readdir('tokens', { recursive: true })).filter(
  (f) => f.endsWith('.json') && !f.includes('$'),
)) {
  const set = file.replace(/\.json$/, '');
  if (!metadata.includes(set)) {
    rows.push(`✖ tokens/${file} is missing from tokens/$metadata.json tokenSetOrder`);
    errors++;
  }
  if (set.startsWith('component/') && componentTheme[set] !== 'enabled') {
    rows.push(`✖ tokens/${file} is not enabled in the Components theme in tokens/$themes.json`);
    errors++;
  }
}

// Every theme needs a mode in the Primitives group, so Figma gets it too.
const themeFolders = (await readdir('tokens/themes', { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name);
for (const theme of themeFolders) {
  if (!themes.some((t) => t.group === 'Primitives' && t.name === theme)) {
    rows.push(`✖ theme "${theme}" has no mode in the Primitives group of tokens/$themes.json`);
    errors++;
  }
}

// People find skills through docs/skills.md, so it has to list each one, and none that are gone.
// A skill's entry has its command on a line of its own under a heading: `/parley-figma-sync`.
const skills = (await readdir('.claude/skills', { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name);
const listed = [
  ...(await readFile('docs/skills.md', 'utf8')).matchAll(/^`\/([a-z0-9-]+)[^`]*`$/gm),
].map((m) => m[1]);
for (const skill of skills.filter((s) => !listed.includes(s))) {
  rows.push(`✖ skill "${skill}" has no entry in docs/skills.md`);
  errors++;
}
for (const skill of listed.filter((s) => !skills.includes(s))) {
  rows.push(`✖ docs/skills.md lists "/${skill}", which isn't in .claude/skills/`);
  errors++;
}

// --- Design proposals (see docs/proposals.md) ------------------------------------------------
// Each proposals/<slug>/ needs proposal.md (fields, an open status, the sections a decision
// needs), stories tagged 'proposal', a docs page, and CSS scoped to the proposal so it can never
// restyle the real component elsewhere. Nothing in the system may import a proposal: once a
// decision is made, the proposal is promoted through the component pattern or deleted.
const PROPOSAL_FIELDS = ['title', 'component', 'status', 'question', 'figma', 'author', 'opened'];
const PROPOSAL_STATUSES = ['exploring', 'in-review'];
const PROPOSAL_SECTIONS = ['What changes', 'Open questions', 'To promote'];
const proposals = existsSync('proposals')
  ? (await readdir('proposals', { withFileTypes: true }))
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort()
  : [];
if (proposals.length) rows.push('\nProposals');
for (const slug of proposals) {
  const dir = `proposals/${slug}`;
  const files = await readdir(dir);
  const problems = [];
  if (!files.includes('proposal.md')) problems.push('missing proposal.md');
  else {
    const raw = await readFile(`${dir}/proposal.md`, 'utf8');
    const front = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const fields = Object.fromEntries(
      front.split('\n').map((l) => [l.split(':')[0].trim(), l.slice(l.indexOf(':') + 1).trim()]),
    );
    for (const f of PROPOSAL_FIELDS) if (!fields[f]) problems.push(`proposal.md missing "${f}"`);
    if (fields.status && !PROPOSAL_STATUSES.includes(fields.status)) {
      problems.push(
        `status "${fields.status}": a decided proposal is promoted or deleted, and recorded in docs/decisions.md`,
      );
    }
    for (const s of PROPOSAL_SECTIONS)
      if (!raw.includes(`## ${s}`)) problems.push(`proposal.md missing "## ${s}"`);
  }
  const stories = files.filter((f) => f.endsWith('.stories.tsx'));
  if (!stories.length) problems.push('missing a .stories.tsx file');
  for (const f of stories) {
    if (!/tags:\s*\[[^\]]*'proposal'/.test(await readFile(`${dir}/${f}`, 'utf8')))
      problems.push(`${f} is not tagged 'proposal'`);
  }
  if (!files.some((f) => f.endsWith('.mdx'))) problems.push('missing an .mdx docs page');
  for (const f of files.filter((x) => x.endsWith('.scss') && x !== '_tokens.scss')) {
    if (!(await readFile(`${dir}/${f}`, 'utf8')).includes(`@scope ([data-proposal='${slug}'])`))
      problems.push(`${f} must wrap its rules in @scope ([data-proposal='${slug}'])`);
  }
  errors += problems.length;
  rows.push(`${problems.length ? '✖' : '✔'} ${slug}`);
  for (const p of problems) rows.push(`    ${p}`);
}
for (const root of ['src', 'playground']) {
  for (const f of await readdir(root, { recursive: true })) {
    if (!/\.(tsx?|scss|mdx)$/.test(f)) continue;
    if (
      /from ['"][^'"]*proposals\/|@use ['"][^'"]*proposals\//.test(
        await readFile(`${root}/${f}`, 'utf8'),
      )
    ) {
      rows.push(`✖ ${root}/${f} imports a proposal: promote it through the component pattern`);
      errors++;
    }
  }
}

console.log(rows.join('\n'));
console.log(
  `\n${names.length} components, ${recipes.length} recipes, ${proposals.length} proposals, ${errors} problems.`,
);
process.exit(errors ? 1 : 0);
