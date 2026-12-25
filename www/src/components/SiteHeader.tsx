import { Header, type HeaderProps } from '../../../src';
import { page, places } from '../site';
import { Logo, MenuParrot } from './Logo';

/** Parley's Header, filled in for this site. React, because Astro can't pass it a drawn logo. */
export const SiteHeader = ({ links }: Pick<HeaderProps, 'links'>) => (
  <Header
    logo={<Logo />}
    homeLabel="Parley, home"
    homeHref={page()}
    skipTo="#content"
    links={links}
    endLinks={places}
    menuArt={<MenuParrot />}
    sticky
  />
);
