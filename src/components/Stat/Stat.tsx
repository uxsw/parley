import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';

interface StatGroupOwnProps {
  /** Two to six Stats. */
  children: ReactNode;
}

export type StatGroupProps = StatGroupOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof StatGroupOwnProps>;

interface StatOwnProps {
  /** The number, written as people should read it: 52, "£1,204", "98%". Can be a short word. */
  figure: ReactNode;
  /** What the figure counts, in a few words. It's read straight after it: "52", "logged decisions". */
  label: ReactNode;
  /** Makes the whole thing a link to where the figure comes from. */
  href?: string;
  /** One img or svg with a background of its own, cropped to 16:9. Hidden from screen readers. */
  picture?: ReactNode;
}

export type StatProps = StatOwnProps & Omit<HTMLAttributes<HTMLLIElement>, keyof StatOwnProps>;

/** A row of key figures. In a space too narrow for all of them, they become a list. */
export function StatGroup({
  children,
  className,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: StatGroupProps) {
  return (
    <div className={cx('pl-stat-group', className)} {...rest}>
      {/* The name goes on the list. Without bullets, Safari needs telling that it is one. */}
      <ul
        className="pl-stat-group__items"
        role="list"
        aria-label={label}
        aria-labelledby={labelledBy}
      >
        {children}
      </ul>
    </div>
  );
}

/** One key figure with a few words. Always inside a StatGroup. */
export function Stat({ figure, label, href, picture, className, ...rest }: StatProps) {
  const Content = href === undefined ? 'div' : 'a';
  return (
    <li className={cx('pl-stat', className)} {...rest}>
      <Content className="pl-stat__content" href={href}>
        {picture && (
          <span className="pl-stat__picture" aria-hidden="true">
            {picture}
          </span>
        )}
        <span className="pl-stat__words">
          <span className="pl-stat__figure">{figure}</span>{' '}
          <span className="pl-stat__label">{label}</span>
        </span>
      </Content>
    </li>
  );
}
