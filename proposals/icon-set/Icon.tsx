// PROPOSAL: an Icon component that shows icons by role, from whichever icon set a project uses.
// A new component, not exported from Pilotlight. See proposal.md.
import { createContext, useContext, type ReactNode } from 'react';
import { cx } from '../../src/utils/cx';
import contract from './contract.json';
import lucide from './generated/lucide.svg?url&no-inline';

/** A role from the icon contract (contract.json), such as "close" or "status-warning". */
export type IconName = keyof typeof contract.roles;

// Which set's sprite to draw from. no-inline keeps it a file, because <use> can't read a data:
// URL. On promotion, the build writes one sprite for the set named in pilotlight.config.json, so
// most apps never set this.
const SpriteContext = createContext(lucide);

/** Draws the icons inside it from another set's sprite (a URL to a generated .svg file). */
export function IconSprite({ href, children }: { href: string; children: ReactNode }) {
  return <SpriteContext.Provider value={href}>{children}</SpriteContext.Provider>;
}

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
  const sprite = useContext(SpriteContext);
  const classes = cx('pl-icon', size !== 'inherit' && `pl-icon--${size}`, className);
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  // Small icons use the set's small drawing, where it has one.
  const id = `pl-icon-${name}${size === 'sm' ? '-sm' : ''}`;
  return (
    <span className={classes} {...a11y}>
      <svg aria-hidden="true" focusable="false">
        <use href={`${sprite}#${id}`} />
      </svg>
    </span>
  );
}
