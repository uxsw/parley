// PROPOSAL: Kicker, a new component. Not exported from Pilotlight. See proposal.md.
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/utils/cx';

export interface KickerProps extends HTMLAttributes<HTMLElement> {
  /**
   * The element to render. p (default) above a heading or inside an hgroup; span inside
   * other text, such as a table caption or a card header.
   */
  as?: 'p' | 'span';
  children: ReactNode;
}

/**
 * A short label above a heading or a section, saying where you are or what kind of thing it
 * is: "Settings · API keys", "Guide · Security", "On this page". Never a heading itself.
 */
export function Kicker({ as: Tag = 'p', className, children, ...rest }: KickerProps) {
  return (
    <Tag className={cx('pl-kicker', className)} {...rest}>
      {children}
    </Tag>
  );
}
