import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react';
import { cx } from '../../utils/cx';

interface TableOwnProps {
  /** What the table shows, in a few words. Required: it's the table's name. */
  caption: ReactNode;
  /** Hides the caption from sight when a heading above says the same. Screen readers still hear it. */
  hideCaption?: boolean;
  /** An ordinary thead and tbody, with TableHeader and TableCell in their rows. */
  children: ReactNode;
}

export type TableProps = TableOwnProps &
  Omit<TableHTMLAttributes<HTMLTableElement>, keyof TableOwnProps>;

interface TableHeaderOwnProps {
  /** What it's the heading of: a column (col, the default) or a row. */
  scope?: 'col' | 'row';
  /** For a column of numbers. Lines the heading up with them. */
  numeric?: boolean;
}

export type TableHeaderProps = TableHeaderOwnProps &
  Omit<ThHTMLAttributes<HTMLTableCellElement>, keyof TableHeaderOwnProps>;

interface TableCellOwnProps {
  /** For numbers people compare. Lines them up at the end of the column. */
  numeric?: boolean;
}

export type TableCellProps = TableCellOwnProps &
  Omit<TdHTMLAttributes<HTMLTableCellElement>, keyof TableCellOwnProps>;

/** Rows of the same details, to look up and compare. Scrolls sideways when there isn't room. */
export function Table({ caption, hideCaption = false, className, children, ...rest }: TableProps) {
  const box = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLTableElement>(null);
  const captionId = `pl-${useId()}`;
  // True until measured, so a page that never runs JavaScript can still be scrolled with a keyboard.
  const [scrolls, setScrolls] = useState(true);

  // A table too wide for its box scrolls, so it has to be reachable with a keyboard.
  useEffect(() => {
    const element = box.current;
    if (!element || !table.current) return;
    const observer = new ResizeObserver(() =>
      setScrolls(element.scrollWidth > element.clientWidth),
    );
    observer.observe(element);
    observer.observe(table.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={cx('pl-table', className)}
      role={scrolls ? 'group' : undefined}
      aria-labelledby={scrolls ? captionId : undefined}
      tabIndex={scrolls ? 0 : undefined}
    >
      <table ref={table} className="pl-table__table" {...rest}>
        <caption
          id={captionId}
          className={hideCaption ? 'pl-visually-hidden' : 'pl-table__caption'}
        >
          {hideCaption ? caption : <span className="pl-table__caption-text">{caption}</span>}
        </caption>
        {children}
      </table>
    </div>
  );
}

/** The heading of a column, or of a row. */
export function TableHeader({
  scope = 'col',
  numeric = false,
  className,
  ...rest
}: TableHeaderProps) {
  return (
    <th
      scope={scope}
      className={cx('pl-table__header', numeric && 'pl-table__header--numeric', className)}
      {...rest}
    />
  );
}

/** One detail in a row. */
export function TableCell({ numeric = false, className, ...rest }: TableCellProps) {
  return (
    <td
      className={cx('pl-table__cell', numeric && 'pl-table__cell--numeric', className)}
      {...rest}
    />
  );
}
