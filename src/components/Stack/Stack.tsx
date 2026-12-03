import type { ElementType, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

/** Keys of the space scale in tokens/primitive/dimension.json. */
export type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20;

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** Gap between children, from the space scale. Defaults to 4 (1rem). */
  gap?: Space;
  /** Column (default) or a wrapping row. */
  direction?: 'column' | 'row';
  /** Element to render. Defaults to div. */
  as?: ElementType;
}

/** Lays out children with even spacing. Thin wrapper over the .pl-stack CSS class. */
export function Stack({
  gap,
  direction = 'column',
  as: Tag = 'div',
  className,
  ...rest
}: StackProps) {
  return (
    <Tag
      className={cx(
        'pl-stack',
        direction === 'row' && 'pl-stack--row',
        gap !== undefined && `pl-stack--gap-${gap}`,
        className,
      )}
      {...rest}
    />
  );
}
