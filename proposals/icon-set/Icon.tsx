// PROPOSAL: an Icon component for Lucide icons. A new component, not exported from Pilotlight.
// See proposal.md.
import type { LucideIcon } from 'lucide-react';
import { cx } from '../../src/utils/cx';

export interface IconProps {
  /** The Lucide icon to show, such as `Plus` from 'lucide-react'. */
  icon: LucideIcon;
  /** inherit (default) follows the text around it, as in a Button. sm 16px, md 20px, lg 24px. */
  size?: 'inherit' | 'sm' | 'md' | 'lg';
  /**
   * Names an icon that carries meaning on its own, such as a warning sign with no text.
   * Leave it out for decorative icons, which are hidden from assistive technology.
   */
  label?: string;
  className?: string;
}

/** Shows one Lucide icon at a Pilotlight size, in the colour of the text around it. */
export function Icon({ icon: Svg, size = 'inherit', label, className }: IconProps) {
  const classes = cx('pl-icon', size !== 'inherit' && `pl-icon--${size}`, className);
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <span className={classes} {...a11y}>
      <Svg aria-hidden="true" focusable="false" />
    </span>
  );
}
