// What the inspection of 30 December 2026 found. The scores and findings are the report's own, shortened.
// The full report is working notes, so it isn't in the repo. After another inspection, change this file.

export interface Station {
  name: string;
  /** Out of 10. */
  score: number;
  /** The score on 12 December 2026, if it had one. */
  before?: number;
  /** The result in a few words. */
  summary: string;
  working: string[];
  toDo: string[];
}

export const inspected = '2026-12-30';

export const stations: Station[] = [
  {
    name: 'Coverage & gaps',
    score: 7,
    before: 6,
    summary: 'Ten more components in 18 days, but still no table.',
    working: [
      '26 components and three recipes, all documented.',
      'All 564 component tokens are used.',
      'New components wait until something real needs them.',
    ],
    toDo: [
      'There’s no table, though Parley is for data-led software.',
      'Nothing sets the space around a page, the width of a form or two unequal columns.',
      'Tags, tooltips, toasts and accordions are missing too.',
    ],
  },
  {
    name: 'Best practices',
    score: 9,
    before: 8,
    summary: 'No hard-coded colours or sizes in any component.',
    working: [
      'Component styles take every colour and size from tokens. The few fixed lengths are screen widths.',
      'About 3,400 Figma layers were checked. None had an unlinked colour or a default name.',
      'None of the 100 links in the documentation is broken.',
    ],
    toDo: ['The README and two guides have a few facts that are out of date.'],
  },
  {
    name: 'Accessibility',
    score: 8,
    before: 9,
    summary: 'Strong automatic checks, but checks by a person have fallen behind.',
    working: [
      '730 colour pairings pass their contrast checks.',
      'Every component example is scanned on all four surfaces, for every change.',
      'Keyboard behaviour is tested with real key presses.',
    ],
    toDo: [
      'The only VoiceOver check on record is from 12 December, before most components changed.',
      'Almost nothing has been tried in Safari, in Firefox or on a phone.',
      'Disabled people haven’t tested it yet.',
    ],
  },
  {
    name: 'Shared language',
    score: 9,
    before: 8,
    summary: 'The same names and values across all 26 components.',
    working: [
      'Words such as size, variant and error mean the same thing everywhere.',
      'Figma uses the same property names as the code.',
      'Class and token names are checked automatically.',
    ],
    toDo: ['Figma mixes two styles of component name, such as “Text input” and “PromptField”.'],
  },
  {
    name: 'Testing & validation',
    score: 7,
    before: 7,
    summary: '1,204 tests pass, in one browser engine.',
    working: [
      'The full set of tests takes about 30 seconds and runs on every change.',
      'The website and the MCP server have tests of their own.',
      'A saved set of AI-built examples is checked against Parley’s rules.',
    ],
    toDo: [
      'Tests run in Chromium only.',
      'The check on AI-built code lets two palette colours through, and misses code that doesn’t compile.',
      'Nothing compares screenshots to catch visual changes. That’s on hold for now, on purpose.',
    ],
  },
  {
    name: 'Orchestration',
    score: 9,
    before: 8,
    summary: 'All 759 Figma variables match the code.',
    working: [
      'Figma and code still matched after a large change to the tokens that day.',
      'The guidelines AI tools read are the same as the ones in the code.',
    ],
    toDo: [
      'Two pairs of guidance disagree, such as what a button says while it’s saving.',
      'Figma components don’t link to their documentation.',
    ],
  },
  {
    name: 'Governance & version control',
    score: 7,
    before: 7,
    summary: 'Decisions are well recorded, but there are no versions yet.',
    working: [
      'About 40 decisions since 12 December are written down, with the reasons and what each one costs.',
      'Nothing can be merged until the automatic checks pass.',
    ],
    toDo: [
      'The pull request template is often left blank.',
      'There are no version numbers or changelog. They’ll come when Parley is ready for others to copy.',
    ],
  },
  {
    name: 'Feedback & adoption',
    score: 6,
    summary: 'This website is the first thing to use Parley.',
    working: [
      'The site uses 14 components and recipes.',
      'It has logged 13 gaps in Parley. Eight are settled, and seven of those changed Parley.',
    ],
    toDo: ['Nobody else uses Parley yet, so nothing tests how a copy would get updates.'],
  },
  {
    name: 'Machine-readable docs',
    score: 8,
    before: 8,
    summary: 'AI can build good screens from the documentation.',
    working: [
      'Guidance, props and tokens are gathered into one file for AI tools.',
      'A new AI agent built three screens from it, and all three passed.',
    ],
    toDo: [
      'A few of Button’s props and one component are missing from what AI tools can see.',
      'Only one AI tool has been tried.',
    ],
  },
  {
    name: 'Agent access',
    score: 8,
    before: 7,
    summary: 'A public MCP server that needs no sign-in.',
    working: [
      'The server answered 36 of the AI agent’s 38 requests.',
      'Three skills cover the regular jobs, such as keeping Figma in step.',
    ],
    toDo: [
      'Parley’s website and Storybook don’t mention the server, so visitors wouldn’t know about it.',
    ],
  },
];

export const total = stations.reduce((sum, { score }) => sum + score, 0);

/** The kit's own bands. */
export const isHealthy = ({ score }: Station) => score >= 8;

/**
 * Each inspection as a percentage of the nine stations scored every time. Feedback & adoption was only
 * scored in the last one, because nothing used Parley before then.
 */
export const history = [
  { name: 'First', date: '12 December', points: 59 },
  { name: 'Second', date: '12 December, after fixes', points: 68 },
  {
    name: 'Third',
    date: '30 December',
    points: stations.reduce((sum, { score, before }) => sum + (before ? score : 0), 0),
  },
].map((inspection) => ({ ...inspection, percent: Math.round((inspection.points / 90) * 100) }));
