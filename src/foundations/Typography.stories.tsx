import type { Meta, StoryObj } from '@storybook/react-vite';
import { byPrefix } from './tokens';

const meta: Meta = { title: 'Foundations/Typography' };
export default meta;

export const Scale: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        Type scale. Body text is <code>md</code>. Headings use the base styles: h1 is{' '}
        <code>4xl</code> down to h5/h6 at <code>lg</code>. <code>xs</code> to <code>lg</code> are
        fixed, so controls keep their height. <code>xl</code> to <code>5xl</code> are fluid: they
        grow from their small-screen size to their large-screen size as the viewport widens. Resize
        the window to see them change.
      </p>
      <table className="sb-table">
        <tbody>
          {byPrefix('font-size.').map((t) => (
            <tr key={t.name}>
              <td>
                <code>{t.name}</code>
                <br />
                <code>{t.min ? `${t.min} → ${String(t.value)} (fluid)` : String(t.value)}</code>
              </td>
              <td style={{ fontSize: `var(${t.name})`, lineHeight: 'var(--pl-line-height-tight)' }}>
                The quick brown fox
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

export const Headings: StoryObj = {
  render: () => (
    <div className="pl-stack pl-stack--gap-4" style={{ maxWidth: '40rem' }}>
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <p>
        Body paragraph. Pilotlight sets no margins on text: spacing between elements comes from
        layout, such as Stack, so components can be dropped anywhere. <a href="#t">Links</a> use the
        surface's link colour.
      </p>
    </div>
  ),
};

export const Weights: StoryObj = {
  render: () => (
    <table className="sb-table" style={{ maxWidth: '40rem' }}>
      <tbody>
        {byPrefix('font-weight.').map((t) => (
          <tr key={t.name}>
            <td>
              <code>{t.name}</code>
            </td>
            <td style={{ fontWeight: `var(${t.name})` }}>
              The quick brown fox ({String(t.value)})
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
