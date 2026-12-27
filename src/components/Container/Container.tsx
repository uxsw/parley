import type { ElementType, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to div. */
  as?: ElementType;
}

/** Centres a page's content, in line with Header and Footer. Thin wrapper over the .pl-container CSS class. */
export function Container({ as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag className={cx('pl-container', className)} {...rest} />;
}
