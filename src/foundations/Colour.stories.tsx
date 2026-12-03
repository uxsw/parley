import type { Meta, StoryObj } from '@storybook/react-vite';
import { byPrefix, surfaces, tokens } from './tokens';

const meta: Meta = { title: 'Foundations/Colour' };
export default meta;

const palettes = ['neutral', 'brand', 'red', 'amber', 'green'];

export const Primitives: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        Raw palettes. Components never use these directly: they use the semantic tokens, which point
        at these. To rebrand, change the <code>brand</code> palette.
      </p>
      {palettes.map((p) => (
        <section key={p} className="pl-stack pl-stack--gap-2">
          <h2>{p}</h2>
          <div className="sb-swatches">
            {byPrefix(`color.${p}.`).map((t) => (
              <div key={t.name} className="sb-swatch">
                <div className="sb-swatch__chip" style={{ background: `var(${t.name})` }} />
                <strong>{t.path.split('.').pop()}</strong>
                <br />
                <code>{String(t.value)}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

const semanticColours = tokens.filter((t) => t.tier === 'semantic' && t.values);

export const Semantic: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        Colour roles. Each one is redefined for every surface, so the same CSS works on any of them.
        Use these in components.
      </p>
      <table className="sb-table">
        <thead>
          <tr>
            <th>Token</th>
            {surfaces.map((s) => (
              <th key={s}>{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanticColours.map((t) => (
            <tr key={t.name}>
              <td>
                <code>{t.name}</code>
                {t.description && <div className="sb-intro">{t.description}</div>}
              </td>
              {surfaces.map((s) => (
                <td key={s} title={t.references?.[s]}>
                  <span className="sb-dot" style={{ background: t.values?.[s] }} />{' '}
                  <code>{t.references?.[s]?.replace(/[{}]/g, '').replace('color.', '')}</code>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

const feedback = ['info', 'success', 'warning', 'danger'];

export const Feedback: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        Status colours. These stay the same on every surface, so anything using them sets its own
        feedback background.
      </p>
      {feedback.map((f) => (
        <div
          key={f}
          className="sb-feedback"
          style={{
            background: `var(--pl-color-feedback-${f}-background)`,
            borderColor: `var(--pl-color-feedback-${f}-border)`,
            color: `var(--pl-color-feedback-${f}-text)`,
          }}
        >
          <strong>{f}</strong>: a message using the {f} feedback tokens.
        </div>
      ))}
    </div>
  ),
};
