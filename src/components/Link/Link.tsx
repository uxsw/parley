import type { AnchorHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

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
          <svg
            className="pl-link__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
          <span className="pl-visually-hidden"> (opens in new tab)</span>
        </>
      )}
    </a>
  );
}
