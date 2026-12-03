import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const meta: Meta = { title: 'Foundations/Surfaces' };
export default meta;

function Sample({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <div data-surface={name} className="sb-surface">
      <span className="sb-surface__label">data-surface="{name}"</span>
      <p>
        Body text, <span style={{ color: 'var(--pl-color-text-subtle)' }}>subtle text</span> and{' '}
        <a href="#surfaces">a link</a>.
      </p>
      <div className="sb-fake-field">Field boundary (border.strong)</div>
      <button type="button" className="sb-fake-button">
        Primary action
      </button>
      {children}
    </div>
  );
}

export const AllSurfaces: StoryObj = {
  name: 'All surfaces',
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">
        Add <code>data-surface</code> to any element to change the colour roles inside it. Tab
        through to check the focus ring on each one.
      </p>
      {['default', 'subtle', 'inverse', 'brand'].map((s) => (
        <Sample key={s} name={s} />
      ))}
    </div>
  ),
};

export const Nested: StoryObj = {
  render: () => (
    <div className="sb-page">
      <p className="sb-intro">Surfaces nest. Each one only affects what is inside it.</p>
      <Sample name="subtle">
        <Sample name="inverse">
          <Sample name="brand">
            <Sample name="default" />
          </Sample>
        </Sample>
      </Sample>
    </div>
  ),
};
