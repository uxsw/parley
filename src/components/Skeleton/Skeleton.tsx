import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** How many lines of text it stands in for. Match what usually arrives. */
  lines?: number;
}

/**
 * Lines that stand in for text on its way, and hold its space. Hidden from screen readers, so always
 * say what is happening in words too.
 */
export function Skeleton({ lines = 3, className, ...rest }: SkeletonProps) {
  return (
    <div className={cx('pl-skeleton', className)} {...rest} aria-hidden="true">
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} className="pl-skeleton__line" />
      ))}
    </div>
  );
}
