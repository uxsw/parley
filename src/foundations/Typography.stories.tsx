import type { Meta, StoryObj } from '@storybook/react-vite';
import { byPrefix } from './tokens';

const meta: Meta = { title: 'Foundations/Typography' };
export default meta;

function ScaleTable({ prefix }: { prefix: string }) {
  return (
    <table className="sb-table">
      <tbody>
        {byPrefix(prefix).map((t) => (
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
  );
}

/** The standard scale: components and app screens. */
export const Scale: StoryObj = {
  name: 'UI scale',
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        The UI scale is the standard: fixed sizes off a 14px base, for components and app screens.
        Body text is <code>md</code>. Headings use the base styles: h1 is <code>4xl</code> down to
        h5/h6 at <code>lg</code>. Components and base styles use <code>font-size.*</code>, which
        points here unless a section opts into the content scale.
      </p>
      <ScaleTable prefix="font-size-ui." />
    </div>
  ),
};

/** The opt-in scale for long-form pages: data-type-scale="content". */
export const ContentScale: StoryObj = {
  name: 'Content scale',
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        The content scale is for long-form and article pages: a 16px base, with fluid headings that
        grow from their small-screen size to their large-screen size as the viewport widens. Put{' '}
        <code>data-type-scale=&quot;content&quot;</code> on a page or section to use it. Everything
        inside follows, controls included. Resize the window to see the headings change.
      </p>
      <ScaleTable prefix="font-size-content." />
    </div>
  ),
};

const HeadingSample = () => (
  <div className="pl-stack pl-stack--gap-4">
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
    <h3>Heading 3</h3>
    <h4>Heading 4</h4>
    <h5>Heading 5</h5>
    <p>
      Body paragraph. Pilotlight sets no margins on text: spacing between elements comes from
      layout, such as Stack, so components can be dropped anywhere. <a href="#t">Links</a> use the
      surface&apos;s link colour.
    </p>
  </div>
);

export const Headings: StoryObj = {
  render: () => (
    <div className="sb-compare" style={{ maxWidth: '64rem' }}>
      <div className="pl-stack pl-stack--gap-3">
        <code>UI scale (standard)</code>
        <HeadingSample />
      </div>
      <div className="pl-stack pl-stack--gap-3" data-type-scale="content">
        <code>data-type-scale=&quot;content&quot;</code>
        <HeadingSample />
      </div>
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
