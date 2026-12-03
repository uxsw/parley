import type { Meta, StoryObj } from '@storybook/react-vite';
import primitiveColour from '../../tokens/primitive/color.json';
import { byPrefix, surfaces, tokens, type Token } from './tokens';

const meta: Meta = { title: 'Foundations/Colour' };
export default meta;

// Built from the tokens, so a new palette or switch shows up here without editing this file.
// Group descriptions (e.g. "Stone. Warm greys…") come from the primitive colour file.
const groupInfo = primitiveColour.color as Record<string, { $description?: string }>;
const primitiveColours = tokens.filter((t) => t.tier === 'primitive' && t.type === 'color');
const groups = [...new Set(primitiveColours.map((t) => t.path.split('.')[1]))];
const isRamp = (g: string) =>
  byPrefix(`color.${g}.`).some((t) => /^\d+$/.test(t.path.split('.')[2]));
const palettes = groups.filter(isRamp);
const switches = groups.filter((g) => !isRamp(g) && byPrefix(`color.${g}.`).length > 1);

const Swatch = ({ t }: { t: Token }) => (
  <div className="sb-swatch">
    <div className="sb-swatch__chip" style={{ background: `var(${t.name})` }} />
    <strong>{t.path.split('.').slice(2).join('.')}</strong>
    <br />
    <code>{t.reference ? t.reference.replace('color.', '') : String(t.value)}</code>
  </div>
);

export const Primitives: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        Raw palettes. Components never use these directly: they use the semantic tokens, which point
        at these. Ramp names are roles (<code>neutral</code>, <code>brand</code>…); the description
        under each names the colour the current palette uses. To rebrand, change the{' '}
        <code>brand</code> palette.
      </p>
      {palettes.map((p) => (
        <section key={p} className="pl-stack pl-stack--gap-2">
          <h2>{p}</h2>
          {groupInfo[p]?.$description && <p className="sb-intro">{groupInfo[p].$description}</p>}
          <div className="sb-swatches">
            {byPrefix(`color.${p}.`).map((t) => (
              <Swatch key={t.name} t={t} />
            ))}
          </div>
        </section>
      ))}
      <h2>Switches</h2>
      <p className="sb-intro">
        Primitive tokens that point at a palette step. Semantic tokens use them so a theme can
        change a choice, such as link colour or the page background, by overriding primitives only.
      </p>
      {switches.map((g) => (
        <section key={g} className="pl-stack pl-stack--gap-2">
          <h3>{g}</h3>
          {groupInfo[g]?.$description && <p className="sb-intro">{groupInfo[g].$description}</p>}
          <div className="sb-swatches">
            {byPrefix(`color.${g}.`).map((t) => (
              <Swatch key={t.name} t={t} />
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
