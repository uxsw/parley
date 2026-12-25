import type { HTMLAttributes, ReactNode } from 'react';
import { Link } from '../../components/Link/Link';
import { cx } from '../../utils/cx';

export interface FooterLink {
  label: string;
  href: string;
  /** 'page' if it's the page people are on, true if they're somewhere inside it. */
  current?: 'page' | true;
}

interface FooterOwnProps {
  /** Who made it, the copyright or the licence, in a sentence or two. */
  children?: ReactNode;
  links: FooterLink[];
  /** page: lines up with a page's content. full: runs to the edges, for apps. */
  width?: 'page' | 'full';
  /** Names the links for screen readers. */
  navLabel?: string;
}

export type FooterProps = FooterOwnProps & Omit<HTMLAttributes<HTMLElement>, keyof FooterOwnProps>;

/** The bottom of a site or app: who it belongs to, and the links people look for last. */
export function Footer({
  children,
  links,
  width = 'page',
  navLabel = 'Footer',
  className,
  ...rest
}: FooterProps) {
  return (
    <footer className={cx('pl-footer', width === 'full' && 'pl-footer--full', className)} {...rest}>
      <div className="pl-footer__inner">
        {children && <div className="pl-footer__about">{children}</div>}
        <nav aria-label={navLabel}>
          <ul className="pl-footer__list" role="list">
            {links.map(({ label, href, current }) => (
              <li key={href}>
                <Link href={href} variant="subtle" aria-current={current}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
