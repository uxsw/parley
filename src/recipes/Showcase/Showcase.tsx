import type { HTMLAttributes, ReactNode } from 'react';
import { Frame, type FrameProps } from '../../components/Frame/Frame';
import { Grid } from '../../components/Grid/Grid';
import { Link } from '../../components/Link/Link';
import { cx } from '../../utils/cx';

export interface ShowcaseItem {
  title: string;
  /** Makes the title a link to more about it. */
  href?: string;
  /** The thing to look at or try. */
  example: ReactNode;
  /** center is for an example narrower than its frame, such as a switch. */
  align?: FrameProps['align'];
  /** A sentence or two. */
  text: ReactNode;
}

interface ShowcaseOwnProps {
  items: ShowcaseItem[];
  /** sm (default) for several small examples, lg for two or three large ones. */
  size?: 'sm' | 'lg';
  /** Level of each title. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export type ShowcaseProps = ShowcaseOwnProps &
  Omit<HTMLAttributes<HTMLElement>, keyof ShowcaseOwnProps | 'children'>;

/** Things to look at or try, each with a heading and a few words below. */
export function Showcase({
  items,
  size = 'sm',
  headingLevel = 3,
  className,
  ...rest
}: ShowcaseProps) {
  const Heading = `h${headingLevel}` as const;
  const large = size === 'lg';
  return (
    <Grid
      as="ul"
      min={large ? 'lg' : 'md'}
      gap={large ? 'lg' : 'md'}
      className={cx('pl-showcase', large && 'pl-showcase--lg', className)}
      {...rest}
    >
      {items.map(({ title, href, example, align, text }) => (
        <li key={title} className="pl-showcase__item">
          <Frame size={size} align={align}>
            {example}
          </Frame>
          <div className="pl-showcase__caption">
            <Heading>{href ? <Link href={href}>{title}</Link> : title}</Heading>
            <div className="pl-showcase__text">{text}</div>
          </div>
        </li>
      ))}
    </Grid>
  );
}
