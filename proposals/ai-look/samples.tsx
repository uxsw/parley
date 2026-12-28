// Made-up answers for the proposal's stories. Nothing here asks a real AI, so trying it is free.
import type { ReactNode } from 'react';

export interface Source {
  name: string;
  heading: string;
  excerpt: string;
}

export interface Sample {
  question: string;
  answer: string;
  sources: Source[];
}

export const SAMPLES: Sample[] = [
  {
    question: 'How should I confirm a delete?',
    answer:
      'Open a Dialog that asks the question in its title, such as "Delete this draft?", and say briefly what will be lost. Use a danger button for the delete, last in the row, with the safe choice before it. Name both: "Keep draft", then "Delete draft". Put the focus on the safe choice, so pressing Enter straight away doesn’t delete anything.',
    sources: [
      {
        name: 'Dialog',
        heading: 'Destructive decisions',
        excerpt:
          'Set role="alertdialog" when the decision is hard to undo, such as deleting. Use variant="danger" for the button that confirms, and name the safe choice too.',
      },
      {
        name: 'Dialog',
        heading: 'Content',
        excerpt:
          'The title asks the question or names the task: "Delete this draft?", "Rename file". Never "Are you sure?", which doesn’t say what about.',
      },
    ],
  },
  {
    question: 'When should I use a switch instead of a checkbox?',
    answer:
      'Use a Switch when the setting applies at once, with no Save button, such as turning on notifications. Use a Checkbox in a form that is submitted later, because people expect a switch to act straight away.',
    sources: [
      {
        name: 'Switch',
        heading: 'When to use',
        excerpt:
          'For settings that apply immediately, with no Save button: notifications, a public profile, showing or hiding something.',
      },
    ],
  },
  {
    question: 'Which token is for secondary text?',
    answer:
      'Use color.text.subtle. It is for secondary text and hints, and it has enough contrast to read on every surface.',
    sources: [
      {
        name: 'Tokens',
        heading: 'Colours',
        excerpt: 'color.text.subtle: secondary text, hints. Still meets 4.5:1.',
      },
    ],
  },
];

const OTHER: Omit<Sample, 'question'> = {
  answer:
    'This is a sample, so it only knows the answers to the questions suggested on this page. The real page would write one from Parley’s documentation.',
  sources: [],
};

export const sampleFor = (question: string): Sample =>
  SAMPLES.find((s) => s.question === question) ?? { question, ...OTHER };

export const ABOUT: ReactNode = (
  <>
    <p>
      An AI model wrote this answer from the sections of Parley’s documentation listed under it. No
      one has checked it.
    </p>
    <p>The sections are quoted from the documentation, not written by AI.</p>
  </>
);
