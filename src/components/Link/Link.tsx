import type { AnchorHTMLAttributes, Ref } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';

interface LinkOwnProps {
  href: string;
  /**
   * default: link colour. subtle: text colour, for low-emphasis links such as footers.
   * nav: no underline until it's pointed at or current. Only for a row or list of links in a nav.
   */
  variant?: 'default' | 'subtle' | 'nav';
  /** Opens in a new tab, shows an icon and tells screen reader users. Use sparingly. */
  external?: boolean;
  /** The link itself, e.g. to move focus to it. */
  ref?: Ref<HTMLAnchorElement>;
}

export type LinkProps = LinkOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkOwnProps>;

/** Navigates to another page or place. Plain <a> elements get the default style too. */
export function Link({
  href,
  variant = 'default',
  external = false,
  rel,
  className,
  children,
  ...rest
}: LinkProps) {
  return (
    <a
      href={href}
      className={cx('pl-link', variant !== 'default' && `pl-link--${variant}`, className)}
      {...rest}
      // Added to any rel of your own, such as nofollow, rather than replaced by it.
      rel={cx(external && 'noopener noreferrer', rel) || undefined}
      {...(external && { target: '_blank' })}
    >
      {children}
      {external && (
        <>
          <Icon name="external-link" className="pl-link__icon" />
          <span className="pl-visually-hidden"> (opens in new tab)</span>
        </>
      )}
    </a>
  );
}
