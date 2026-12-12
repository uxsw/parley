import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';

interface CardOwnProps {
  /** Card heading. */
  title?: ReactNode;
  /** Heading level for the title, to fit the page outline. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Makes the whole card a link to this URL, through its title. Needs a title. */
  href?: string;
  /** Gives the card its own surface and that surface's fill, e.g. "inverse" to make it stand out. */
  surface?: 'default' | 'subtle' | 'inverse' | 'brand';
  /** Actions or metadata at the bottom of the card. Not allowed with href. */
  footer?: ReactNode;
  /** Element to render. Use article for self-contained items such as posts. */
  as?: 'div' | 'article' | 'section' | 'li';
  children?: ReactNode;
}

export type CardProps = CardOwnProps & Omit<HTMLAttributes<HTMLElement>, keyof CardOwnProps>;

/** Groups related content and actions. With href, the whole card is one link. */
export function Card({
  title,
  headingLevel = 3,
  href,
  surface,
  footer,
  as: Tag = 'div',
  className,
  children,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  if (import.meta.env.DEV && href && footer) {
    console.warn('Parley Card: a linked card cannot have a footer with its own actions.');
  }
  return (
    <Tag
      className={cx('pl-card', href && 'pl-card--linked', className)}
      data-surface={surface}
      {...rest}
    >
      {title && (
        <Heading className="pl-card__title">
          {href ? (
            <a className="pl-card__link" href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
      )}
      {children && <div className="pl-card__body">{children}</div>}
      {href && <Icon name="go" className="pl-card__go" />}
      {footer && !href && <div className="pl-card__footer">{footer}</div>}
    </Tag>
  );
}
