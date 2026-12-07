import { createElement } from 'react';
import { cx } from '../../utils/cx';
import generated from '../../generated/icons.json';

/**
 * A role from the icon contract (icons/contract.json), such as "close" or "status-warning".
 * The project's icon set, chosen in pilotlight.config.json, decides how each one looks.
 */
export type IconName = keyof typeof generated.icons;

interface Drawing {
  viewBox: string;
  nodes: (string | Record<string, string>)[][];
}
const icons: Record<IconName, Drawing & { sm?: Drawing }> = generated.icons;

// The set's SVG attribute names (fill-rule) become React's (fillRule).
const reactProps = (attrs: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(attrs).map(([k, v]) => [k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v]),
  );

export interface IconProps {
  /** The role to show, from the icon contract. */
  name: IconName;
  /** inherit (default) follows the text around it, as in a Button. sm 16px, md 20px, lg 24px. */
  size?: 'inherit' | 'sm' | 'md' | 'lg';
  /**
   * Names an icon that carries meaning on its own, such as a warning sign with no text.
   * Leave it out for decorative icons, which are hidden from assistive technology.
   */
  label?: string;
  className?: string;
}

/** Shows one icon from the project's icon set, in the colour of the text around it. */
export function Icon({ name, size = 'inherit', label, className }: IconProps) {
  const icon = icons[name];
  // Small icons use the set's small drawing, where it has one.
  const drawing = size === 'sm' && icon.sm ? icon.sm : icon;
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <span className={cx('pl-icon', size !== 'inherit' && `pl-icon--${size}`, className)} {...a11y}>
      <svg
        viewBox={drawing.viewBox}
        aria-hidden="true"
        focusable="false"
        {...reactProps(generated.paint)}
      >
        {drawing.nodes.map(([tag, attrs], i) =>
          createElement(tag as string, { key: i, ...reactProps(attrs as Record<string, string>) }),
        )}
      </svg>
    </span>
  );
}
