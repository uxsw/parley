// Storybook helpers for design proposals (see docs/proposals.md). Not part of Pilotlight.
import type { Decorator } from '@storybook/react-vite';
import { parseGuidance } from './guidance';

export const OUTCOMES = [
  ['Replace', 'The proposal becomes the component.'],
  ['Variant', 'It is added to the component as a new variant, size or state.'],
  ['New component', 'It becomes a component of its own.'],
  ['Reject', 'It is deleted. The reason is recorded so the idea is not explored again blind.'],
] as const;

const STATUS: Record<string, string> = {
  exploring: 'Exploring: still being shaped, not ready for a decision',
  'in-review': 'In review: ready for a decision',
};

/**
 * Wraps a proposal's stories in data-proposal="<slug>". Proposal CSS is scoped to it with
 * @scope, so it never restyles the real component anywhere else in Storybook.
 */
export const proposalDecorator =
  (slug: string): Decorator =>
  (Story) => (
    <div data-proposal={slug}>
      <Story />
    </div>
  );

/** The facts a decision needs, from the frontmatter of proposal.md. */
export function ProposalHeader({ raw }: { raw: string }) {
  const { meta } = parseGuidance(raw);
  const figma = meta.figma?.startsWith('https://') ? (
    <a href={meta.figma}>Open in Figma</a>
  ) : (
    meta.figma
  );
  return (
    <div className="sb-proposal">
      <p className="sb-lede">{meta.question}</p>
      <table className="sb-table">
        <tbody>
          <tr>
            <th scope="row">Status</th>
            <td>
              <span className="sb-proposal__status">{STATUS[meta.status] ?? meta.status}</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Component</th>
            <td>{meta.component}</td>
          </tr>
          <tr>
            <th scope="row">Figma</th>
            <td>{figma}</td>
          </tr>
          <tr>
            <th scope="row">Proposed by</th>
            <td>
              {meta.author}, {meta.opened}
            </td>
          </tr>
          <tr>
            <th scope="row">Possible outcomes</th>
            <td>
              {OUTCOMES.map(([name, what]) => (
                <div key={name}>
                  <strong>{name}.</strong> {what}
                </div>
              ))}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** One row per proposal, for the About proposals page. */
export function ProposalIndex({ files }: { files: Record<string, string> }) {
  type Row = Record<'slug' | 'title' | 'question' | 'component' | 'status' | 'opened', string>;
  const rows = Object.entries(files).map(
    ([file, raw]) => ({ ...parseGuidance(raw).meta, slug: file.split('/').at(-2) ?? file }) as Row,
  );
  if (!rows.length) return <p>No open proposals.</p>;
  return (
    <table className="sb-table">
      <thead>
        <tr>
          <th scope="col">Proposal</th>
          <th scope="col">Question</th>
          <th scope="col">Component</th>
          <th scope="col">Status</th>
          <th scope="col">Opened</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.slug}>
            <td>
              {r.title}
              <br />
              <code>proposals/{r.slug}</code>
            </td>
            <td>{r.question}</td>
            <td>{r.component}</td>
            <td>{r.status}</td>
            <td>{r.opened}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
