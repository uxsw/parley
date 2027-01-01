import config from '../../../parley.config.json';
import { page, places } from '../site';
import type { Gap } from './Gaps';

// The longer words on the "Why AI" pages. What it's for, and what it mustn't claim: docs/site-ai-page.md

export const file = (path: string) => `${config.repoUrl}/blob/main/${path}`;

/** What each picture shows, as no one else would describe them for people who can't see them. */
export const captions = {
  expenses: {
    without: 'A bright yellow header, then a pale blue page, then a dark green side panel.',
    with: 'The same fields, buttons and colours each time. One adds a header, and one puts two options side by side.',
  },
  bookings: {
    without: 'A similar list each time, but three ways to show whether a booking is confirmed.',
    with: 'The same list, and almost the same coloured labels. The AI had to make those, because Parley doesn’t have any yet.',
  },
  requests: {
    without: 'Three different headers, and two ways to show that something is urgent.',
    with: 'The same message, figures and tabs. The third lays out its list in its own way, without Parley’s table.',
  },
};

/** What every change has to pass, from .github/workflows/ci.yml. */
export const checks = [
  'Colour contrast, for every pairing',
  'Accessibility, for every example on four backgrounds',
  'Keyboard use, with real key presses',
  'Code, guidance and examples, for every component',
  'Parley’s rules, on a saved set of screens AI made',
];

/** Components that came from a gap someone logged: docs/site-gaps.md */
export const filled = [
  { name: 'Table', gap: 'for comparing rows of details' },
  { name: 'Accordion', gap: 'for rows that open to show more' },
  { name: 'Grid', gap: 'for equal columns that fit their space' },
  { name: 'Container', gap: 'for one page width everywhere' },
];

/** How Parley is governed, each with somewhere to read more. */
export const rails = ({
  decisions,
  total,
  year,
}: Record<'decisions' | 'total', number> & { year: string }) => [
  {
    title: 'Rules for AI',
    text: 'One guide that tells any AI tool how to build with Parley, and what it mustn’t make up.',
    href: file('parley.md'),
  },
  {
    title: 'Repeatable skills',
    text: 'Three jobs AI does the same way each time: build a component, score it, and sync Figma.',
    href: file('docs/skills.md'),
  },
  {
    title: 'Proposals',
    text: 'I build new ideas separately and try them out, then decide whether they join Parley.',
    href: file('docs/proposals.md'),
  },
  {
    title: 'Decisions',
    text: `${decisions} decisions, each with its reasons. AI reads them before it suggests a change.`,
    href: file('docs/decisions.md'),
  },
  {
    title: 'Inspection',
    text: `AI scored Parley ${total} out of 100 in ${year}, using Brad Frost’s public inspection.`,
    href: page('inspection/'),
  },
  {
    title: 'Live guidance',
    text: 'Every component with its guidance and working examples, to read and try.',
    href: places[0].href,
  },
];

/** From docs/site-gaps.md, five at most. The order of work matches docs/roadmap.md. */
export const gaps: Gap[] = [
  {
    found: 'A label for a status',
    here: 'We wrote “Checked” and “Not yet” as plain words in the list below.',
    next: 'Next. Six of the nine screens in the test had to make their own.',
  },
  {
    found: 'Two columns of different widths',
    here: 'We made our own for the first page.',
    next: 'Next. This has come up more often than anything else.',
  },
  {
    found: 'A large figure with a few words',
    here: 'We made our own on the first page.',
    next: 'Later. The inspection page has one too, so they should match.',
  },
  {
    found: 'Numbered steps',
    here: 'We used Parley’s grid and added the numbers.',
    next: 'Next. They’re already on the list of layouts to add.',
  },
  {
    found: 'Tables on a phone',
    here: 'You have to scroll sideways to read the last columns.',
    next: 'Not planned. Turning rows into cards would fit, but you couldn’t compare them.',
  },
];

/** Change a result only after doing the check. Screen readers need a person: docs/voiceover-checklist.md */
export const access = [
  {
    name: 'Using a keyboard',
    result: 'Checked by a test.',
    detail:
      'The Tab key reaches every link and control in reading order, and you can always see where you are. This is tested with real key presses on every change.',
  },
  {
    name: 'Seeing it',
    result: 'Checked by a test.',
    detail:
      'The colours have enough contrast, and everything still fits when you zoom in to 400%. I haven’t tried it on a real phone yet.',
  },
  {
    name: 'Using a screen reader',
    result: 'Not yet.',
    detail:
      'A test confirms that the headings, links and buttons have names. It can’t tell whether the pages make sense read aloud, so I’ll check that by listening to them.',
  },
  {
    name: 'People who rely on these',
    result: 'Not yet.',
    detail: 'Nobody who uses a keyboard or screen reader every day has tried these pages.',
  },
];
