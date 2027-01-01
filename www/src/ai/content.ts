import config from '../../../parley.config.json';
import type { Gap, Risk } from './Tables';

// The longer words on the "Why AI" page. What it's for, and what it mustn't claim: docs/site-ai-page.md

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

export const risks: Risk[] = [
  {
    risk: 'AI makes up its own version',
    usually: 'A new button or colour turns up each time. Each one looks fine on its own.',
    parley:
      'AI looks up the real parts before it builds. A check can then flag names that don’t exist.',
    proof: { label: 'How AI looks things up', href: file('docs/mcp.md') },
  },
  {
    risk: 'Design and code drift apart',
    usually:
      'The design file and the product slowly stop matching, and nobody knows which is right.',
    parley:
      'AI compares the two and lists what changed on each side. A person chooses what to copy.',
    proof: { label: 'How they stay in step', href: file('figma/README.md') },
  },
  {
    risk: 'Accessibility is left until last',
    usually: 'Problems turn up just before launch, when they cost the most to fix.',
    parley:
      'Contrast, keyboard use and common mistakes are checked automatically, for every change.',
    proof: { label: 'The checks', href: file('.github/workflows/ci.yml') },
  },
  {
    risk: 'Nobody remembers why',
    usually: 'People leave, and the same questions are argued over again.',
    parley:
      'Each decision is written down with its reasons and what it costs. AI reads them before it reviews a part.',
    proof: { label: 'The decisions', href: file('docs/decisions.md') },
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
    here: 'We made our own at the top of this page, and again at the end.',
    next: 'Next. This has come up more often than anything else.',
  },
  {
    found: 'A large figure with a few words',
    here: 'We made our own for the three at the top.',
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
      'A test confirms that the headings, links and buttons have names. It can’t tell whether the page makes sense read aloud, so I’ll check that by listening to it.',
  },
  {
    name: 'People who rely on these',
    result: 'Not yet.',
    detail: 'Nobody who uses a keyboard or screen reader every day has tried this page.',
  },
];
