import config from '../../parley.config.json';
import type { HeaderLink } from '../../src';
import docs from '../../src/generated/docs.json';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
// Storybook and the search page share the live address but aren't part of this site, so while it runs
// on its own (npm run www) their links go to the live ones.
const elsewhere = import.meta.env.DEV ? config.siteUrl : '';

/** The address of one of the website's own pages: page('components/button/'). */
export const page = (path = '') => base + path;

/**
 * The website's sections, in order. Most are parts of the home page for now. Give one its own address
 * when its first page is built.
 */
export const sections: HeaderLink[] = [
  { label: 'Components', href: page('#components') },
  { label: 'How it’s made', href: page('#made') },
  { label: 'Why AI', href: page('ai-and-design-systems/') },
  { label: 'Inspection', href: page('inspection/') },
  { label: 'Get started', href: page('#start') },
];

const storybook = `${elsewhere}/storybook/`;
export const search = `${elsewhere}/search`;

/** Places outside the website. */
export const places: HeaderLink[] = [
  { label: 'Storybook', href: storybook },
  { label: 'Search the docs', href: search },
  { label: 'GitHub', href: config.repoUrl },
];

export const licence = `${config.repoUrl}/blob/main/LICENSE`;

/** Whether a link is the page itself, or the section it's in. */
export const current = (href: string, pathname: string): HeaderLink['current'] => {
  if (href === pathname) return 'page';
  return href.startsWith(base) && href !== base && pathname.startsWith(href) ? true : undefined;
};

/** Every component. Their pages are Storybook's until the website has its own. */
export const components = docs.components.map(({ name, storyId, summary }) => ({
  name,
  summary,
  href: `${storybook}?path=/docs/${storyId}--docs`,
}));

export const componentHref = (name: string) =>
  components.find((component) => component.name === name)!.href;
