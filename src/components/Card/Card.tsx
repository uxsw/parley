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
  /** One img, picture, video or svg across the top, cropped to 16:9. Use alt="" if it's decorative. */
  media?: ReactNode;
  /** Gives the card its own surface and that surface's fill, e.g. "inverse" to make it stand out. */
  surface?: 'default' | 'subtle' | 'inverse' | 'brand';
  /** Buttons, links or metadata at the bottom of the card. They work on their own in a linked card. */
  footer?: ReactNode;
  /** Element to render. Defaults to article. Use li for cards in a list. */
  as?: 'article' | 'li' | 'section' | 'div';
  children?: ReactNode;
}

export type CardProps = CardOwnProps & Omit<HTMLAttributes<HTMLElement>, keyof CardOwnProps>;

/** One unit of content in a set. With href, the whole card follows the link in its title. */
export function Card({
  title,
  headingLevel = 3,
  href,
  media,
  surface,
  footer,
  as: Tag = 'article',
  className,
  children,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  if (import.meta.env.DEV && href && !title) {
    console.warn('Parley Card: href needs a title. The title is the link, and names it.');
  }
  return (
    <Tag className={cx('pl-card', className)} data-surface={surface} {...rest}>
      {media && <div className="pl-card__media">{media}</div>}
      {title && (
        <Heading className="pl-card__title">
          {href ? (
            <>
              <a className="pl-card__link" href={href}>
                {title}
              </a>
              <Icon name="go" className="pl-card__go" />
            </>
          ) : (
            title
          )}
        </Heading>
      )}
      {children && <div className="pl-card__body">{children}</div>}
      {footer && <div className="pl-card__footer">{footer}</div>}
    </Tag>
  );
}
