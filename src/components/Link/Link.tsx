import type { AnchorHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';

interface LinkOwnProps {
  href: string;
  /** default: link colour. subtle: text colour, for low-emphasis links such as footers. */
  variant?: 'default' | 'subtle';
  /** Opens in a new tab, shows an icon and tells screen reader users. Use sparingly. */
  external?: boolean;
}

export type LinkProps = LinkOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkOwnProps>;

/** Navigates to another page or place. Plain <a> elements get the default style too. */
export function Link({
  href,
  variant = 'default',
  external = false,
  className,
  children,
  ...rest
}: LinkProps) {
  return (
    <a
      href={href}
      className={cx('pl-link', variant === 'subtle' && 'pl-link--subtle', className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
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
