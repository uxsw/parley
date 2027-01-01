import config from '../../../parley.config.json';

// The longer words on the Evidence page, and what the test's pictures show.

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
