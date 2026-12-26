import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';

export interface FrameProps extends HTMLAttributes<HTMLDivElement> {
  /** One thing to look at or try. Put several in a Stack. */
  children: ReactNode;
  /** The smallest height: sm (13rem, the default) or lg (17rem). */
  size?: 'sm' | 'lg';
  /** stretch (default) fills the width. center is for something narrow, such as a switch. */
  align?: 'stretch' | 'center';
}

/** An area that holds something to look at or try, such as a live component. */
export function Frame({ size = 'sm', align = 'stretch', className, ...rest }: FrameProps) {
  return (
    <div
      className={cx(
        'pl-frame',
        size === 'lg' && 'pl-frame--lg',
        align === 'center' && 'pl-frame--center',
        className,
      )}
      {...rest}
    />
  );
}
