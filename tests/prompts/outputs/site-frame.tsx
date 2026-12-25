// Baseline output for tests/prompts/site-frame.json (written by Claude from parley.md).
import type { ReactNode } from 'react';
import { Footer, Header, type HeaderLink } from 'parley';

const links: HeaderLink[] = [
  { label: 'Projects', href: '/projects', current: 'page' },
  { label: 'Usage', href: '/usage' },
  { label: 'Team', href: '/team' },
];

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Header
        logo="Acme"
        homeLabel="Acme, home"
        skipTo="#main"
        collapseBelow="sm"
        links={links}
        endLinks={[{ label: 'Help centre', href: 'https://help.example.com' }]}
      />
      <main id="main">{children}</main>
      <Footer links={links}>Made by Acme Ltd</Footer>
    </>
  );
}
