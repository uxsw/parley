import { useId, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../../components/Button/Button';
import { Icon } from '../../components/Icon/Icon';
import { Link } from '../../components/Link/Link';
import { cx } from '../../utils/cx';

export interface HeaderLink {
  label: string;
  href: string;
  /** 'page' if it's the page people are on, true if they're somewhere inside it. */
  current?: 'page' | true;
}

interface HeaderOwnProps {
  /** Your logo or name. The header makes it a link home. */
  logo: ReactNode;
  /** What screen readers call the logo's link, such as "Acme, home". */
  homeLabel: string;
  homeHref?: string;
  /** Where the "Skip to content" link goes: the id of your main element, such as '#content'. */
  skipTo: string;
  /** The main places people go, most important first. */
  links: HeaderLink[];
  /** A second group at the far end, such as links to other sites. */
  endLinks?: HeaderLink[];
  /** One or two small controls that stay in view at every size, such as an account Menu. */
  actions?: ReactNode;
  /**
   * How narrow the header gets before its links move into a menu: 40, 60 or 80rem. Use the smallest
   * that fits every link in one row.
   */
  collapseBelow?: 'sm' | 'md' | 'lg';
  /** Stays in view as the page scrolls, except on very short screens. */
  sticky?: boolean;
  /** page: lines up with a page's content. full: runs to the edges, for apps. */
  width?: 'page' | 'full';
  /** Names the navigation for screen readers. */
  navLabel?: string;
  menuLabel?: string;
  skipLabel?: string;
}

export type HeaderProps = HeaderOwnProps &
  Omit<HTMLAttributes<HTMLElement>, keyof HeaderOwnProps | 'children'>;

/** The top of a site or app: a logo, the main links and a few controls. */
export function Header({
  logo,
  homeLabel,
  homeHref = '/',
  skipTo,
  links,
  endLinks = [],
  actions,
  collapseBelow = 'md',
  sticky = false,
  width = 'page',
  navLabel = 'Main',
  menuLabel = 'Menu',
  skipLabel = 'Skip to content',
  className,
  ...rest
}: HeaderProps) {
  const listId = useId();
  const list = useRef<HTMLUListElement>(null);
  // Needed for a link to part of the same page, where nothing else would close the menu.
  const close = () => {
    if (list.current?.matches(':popover-open')) list.current.hidePopover();
  };

  return (
    <header
      className={cx(
        'pl-header',
        `pl-header--collapse-${collapseBelow}`,
        width === 'full' && 'pl-header--full',
        sticky && 'pl-header--sticky',
        className,
      )}
      {...rest}
    >
      <Link className="pl-header__skip" href={skipTo} variant="subtle" data-surface="inverse">
        {skipLabel}
      </Link>
      <div className="pl-header__inner">
        <a className="pl-header__home" href={homeHref} aria-label={homeLabel}>
          {logo}
        </a>
        {/* One list at every size. The browser opens and closes it, so it works before any
            JavaScript has loaded. */}
        <nav className="pl-header__nav" aria-label={navLabel}>
          <Button
            className="pl-header__menu"
            variant="secondary"
            iconEnd={<Icon name="chevron-down" className="pl-header__menu-icon" />}
            popoverTarget={listId}
          >
            {menuLabel}
          </Button>
          <ul className="pl-header__list" id={listId} ref={list} role="list" popover="auto">
            {[...links, ...endLinks].map(({ label, href, current }, i) => (
              <li key={href} className={cx(i === links.length && 'pl-header__end') || undefined}>
                <Link
                  className="pl-header__link"
                  href={href}
                  variant="nav"
                  aria-current={current}
                  onClick={close}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {actions && <div className="pl-header__actions">{actions}</div>}
      </div>
    </header>
  );
}
