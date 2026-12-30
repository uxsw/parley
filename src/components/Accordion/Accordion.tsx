import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';

interface AccordionOwnProps {
  /** One AccordionItem for each row. */
  children: ReactNode;
  /** Adds a button above the rows that opens them all, then closes them all. */
  openAllButton?: boolean;
  /** What the button says while any row is closed. */
  openAllLabel?: string;
  /** What the button says once every row is open. */
  closeAllLabel?: string;
}

export type AccordionProps = AccordionOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof AccordionOwnProps>;

interface AccordionItemOwnProps {
  /** What the row is about. Always shows. */
  title: ReactNode;
  /** A sentence under the title, to help people decide whether to open the row. */
  description?: ReactNode;
  /** A short detail at the end of the row, such as a count, a date or a status. */
  meta?: ReactNode;
  /** Starts open. After that, people open and close it. */
  defaultOpen?: boolean;
  /** What the row opens to show. */
  children: ReactNode;
}

export type AccordionItemProps = AccordionItemOwnProps &
  Omit<ComponentProps<'details'>, keyof AccordionItemOwnProps | 'open' | 'name'>;

// The browser opens and closes rows, so the page itself is the only record of which are open.
const rowsIn = (root: HTMLElement | null) => [
  ...(root?.querySelectorAll<HTMLDetailsElement>('.pl-accordion__item') ?? []),
];
const allOpenIn = (root: HTMLElement | null) => {
  const rows = rowsIn(root);
  return rows.length > 0 && rows.every((row) => row.open);
};

/** A set of rows that each open to show more. Any number can be open at once. */
export function Accordion({
  children,
  openAllButton = false,
  openAllLabel = 'Open all',
  closeAllLabel = 'Close all',
  className,
  ...rest
}: AccordionProps) {
  const root = useRef<HTMLDivElement>(null);
  const allOpen = useSyncExternalStore(
    useCallback((changed) => {
      const element = root.current;
      // toggle doesn't bubble, so listen on the way down.
      element?.addEventListener('toggle', changed, true);
      return () => element?.removeEventListener('toggle', changed, true);
    }, []),
    () => allOpenIn(root.current),
    () => false,
  );

  return (
    <div ref={root} className={cx('pl-accordion', className)} {...rest}>
      {openAllButton && (
        <Button
          className="pl-accordion__open-all"
          variant="secondary"
          size="sm"
          aria-expanded={allOpen}
          onClick={() => {
            const open = !allOpenIn(root.current);
            for (const row of rowsIn(root.current)) row.open = open;
          }}
        >
          {allOpen ? closeAllLabel : openAllLabel}
        </Button>
      )}
      <div className="pl-accordion__rows">{children}</div>
    </div>
  );
}

/** One row of an Accordion. Built on the browser's own details element. */
export function AccordionItem({
  title,
  description,
  meta,
  defaultOpen = false,
  className,
  children,
  ...rest
}: AccordionItemProps) {
  // Kept from the first render, so a later change to the page never opens or closes a row.
  const [open] = useState(defaultOpen);
  return (
    <details className={cx('pl-accordion__item', className)} open={open} {...rest}>
      <summary className="pl-accordion__row">
        <Icon name="chevron-down" className="pl-accordion__arrow" />
        <span className="pl-accordion__label">
          <span className="pl-accordion__text">
            <span className="pl-accordion__title">{title}</span>{' '}
            {description && <span className="pl-accordion__description">{description}</span>}
          </span>{' '}
          {meta && <span className="pl-accordion__meta">{meta}</span>}
        </span>
      </summary>
      <div className="pl-accordion__content">{children}</div>
    </details>
  );
}
