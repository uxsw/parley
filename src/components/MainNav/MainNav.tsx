import { useId, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Link } from '../Link/Link';

export interface MainNavLink {
  label: string;
  href: string;
  /** 'page' if it's the page people are on, true if they're somewhere inside it. */
  current?: 'page' | true;
}

interface MainNavOwnProps {
  /** The main places people go, most important first. */
  links: MainNavLink[];
  /** A second, quieter group, such as links to other sites. */
  endLinks?: MainNavLink[];
  /**
   * How narrow the header gets before its links move into a menu: 40, 60 or 80rem. Use the smallest
   * that fits every link in one row.
   */
  collapseBelow?: 'sm' | 'md' | 'lg';
  /** Match the header's: page lines up with a page's content, full runs to the edges. */
  width?: 'page' | 'full';
  /** Names the navigation for screen readers. */
  label?: string;
  /** Names the menu button, which shows only an icon. */
  menuLabel?: string;
  /** A drawing for the bottom corner of the open menu. Decorative: hidden from assistive tech. */
  art?: ReactNode;
}

export type MainNavProps = MainNavOwnProps &
  Omit<HTMLAttributes<HTMLElement>, keyof MainNavOwnProps | 'children'>;

/** A site's main links: a row when there's room, and a menu that fills the screen when there isn't. */
export function MainNav({
  links,
  endLinks = [],
  collapseBelow = 'md',
  width = 'page',
  label = 'Main',
  menuLabel = 'Menu',
  art,
  className,
  onBlur,
  ...rest
}: MainNavProps) {
  const panelId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const close = () => {
    if (panel.current?.matches(':popover-open')) panel.current.hidePopover();
  };

  const list = (items: MainNavLink[], part: 'links' | 'end') => (
    <ul className={`pl-main-nav__${part}`} role="list">
      {items.map(({ label, href, current }) => (
        <li key={href}>
          {/* Closes for a link to part of the same page, where nothing else would. */}
          <Link
            className="pl-main-nav__link"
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
  );

  return (
    <nav
      aria-label={label}
      className={cx(
        'pl-main-nav',
        `pl-main-nav--collapse-${collapseBelow}`,
        width === 'full' && 'pl-main-nav--full',
        className,
      )}
      // Tabbing out closes it, so the keyboard never moves around the page hidden behind.
      onBlur={(event) => {
        onBlur?.(event);
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      {...rest}
    >
      {/* The browser opens and closes it, and tells screen readers which, so it works before any
          JavaScript has loaded. */}
      <Button
        className="pl-main-nav__button"
        variant="tertiary"
        size="lg"
        aria-label={menuLabel}
        popoverTarget={panelId}
        iconStart={
          <span className="pl-main-nav__icons">
            <Icon name="menu" size="md" className="pl-main-nav__lines" />
            <Icon name="close" size="md" className="pl-main-nav__cross" />
          </span>
        }
      />
      <div className="pl-main-nav__panel" id={panelId} ref={panel} popover="auto">
        {list(links, 'links')}
        {endLinks.length > 0 && list(endLinks, 'end')}
        {art && (
          <div className="pl-main-nav__art" aria-hidden="true">
            {art}
          </div>
        )}
      </div>
    </nav>
  );
}
