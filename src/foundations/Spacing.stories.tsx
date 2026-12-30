import type { Meta, StoryObj } from '@storybook/react-vite';
import { byPrefix, tokens } from './tokens';

const meta: Meta = { title: 'Foundations/Spacing and radius' };
export default meta;

export const Spacing: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        A 4px grid. The token number times 4 gives the size in pixels: <code>space-4</code> is 16px.
      </p>
      <table className="sb-table">
        <tbody>
          {byPrefix('space.')
            .filter((t) => t.tier === 'primitive')
            .map((t) => (
              <tr key={t.name}>
                <td style={{ width: '12rem' }}>
                  <code>{t.name}</code>
                </td>
                <td style={{ width: '6rem' }}>
                  <code>{String(t.value)}</code>
                </td>
                <td>
                  <div className="sb-bar" style={{ width: `var(${t.name})` }} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <p className="sb-intro">
        Semantic tokens name the steps used most. Prefer these where one fits.
      </p>
      <table className="sb-table">
        <tbody>
          {tokens
            .filter((t) => t.tier === 'semantic' && t.type === 'dimension')
            .map((t) => (
              <tr key={t.name}>
                <td style={{ width: '14rem' }}>
                  <code>{t.sass}</code>
                </td>
                <td style={{ width: '8rem' }}>
                  <code>{t.reference}</code>
                </td>
                <td>{t.description}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  ),
};

export const Radius: StoryObj = {
  render: () => (
    <div className="pl-stack pl-stack--row pl-stack--gap-6">
      {byPrefix('radius.').map((t) => (
        <div key={t.name} className="pl-stack pl-stack--gap-2">
          <div className="sb-radius" style={{ borderRadius: `var(${t.name})` }} />
          <code>{t.name.replace('--pl-', '')}</code>
        </div>
      ))}
    </div>
  ),
};
