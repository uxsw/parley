import type { ElementType, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /** The narrowest a column gets: sm (12rem), md (16rem, the default) or lg (24rem). */
  min?: 'sm' | 'md' | 'lg';
  /** Space between items, across and down: sm (16px), md (24px, the default) or lg (32px). */
  gap?: 'sm' | 'md' | 'lg';
  /** Element to render. Defaults to div. */
  as?: ElementType;
}

/** Lays out children in equal columns, as many as fit. Thin wrapper over the .pl-grid CSS class. */
export function Grid({
  min = 'md',
  gap = 'md',
  as: Tag = 'div',
  role,
  className,
  ...rest
}: GridProps) {
  return (
    <Tag
      className={cx('pl-grid', `pl-grid--min-${min}`, `pl-grid--gap-${gap}`, className)}
      // Without bullets, Safari stops announcing a list as one unless it's told to.
      role={role ?? (Tag === 'ul' || Tag === 'ol' ? 'list' : undefined)}
      {...rest}
    />
  );
}
