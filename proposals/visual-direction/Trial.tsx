// PROPOSAL: a louder Parley. See proposal.md.
import { useState, type FormEvent, type ReactNode } from 'react';
import { Alert, Button, Link, Stack, Switch, TextInput } from '../../src';
import { cx } from '../../src/utils/cx';

/* -------------------------------------------------------------------------------------------- */
/* Typefaces                                                                                    */
/* -------------------------------------------------------------------------------------------- */

export const PAIRINGS = [
  { id: 'young-serif', heading: 'Young Serif', text: 'IBM Plex Sans' },
  { id: 'besley', heading: 'Besley', text: 'Libre Franklin' },
  { id: 'eczar', heading: 'Eczar', text: 'Schibsted Grotesk' },
  { id: 'bricolage', heading: 'Bricolage Grotesque', text: 'IBM Plex Sans' },
] as const;

export type Pairing = (typeof PAIRINGS)[number]['id'];

/** Sets a pairing for everything inside it, components included. */
export function Typeface({ pairing, children }: { pairing: Pairing; children: ReactNode }) {
  return <div className={`pl-trial-type pl-trial-type--${pairing}`}>{children}</div>;
}

/** Switches typeface while you look. A tool for judging the trial, not part of the design. */
export function TypefaceSwitcher({
  value,
  onValueChange,
}: {
  value: Pairing;
  onValueChange: (value: Pairing) => void;
}) {
  return (
    <fieldset className="pl-trial-switcher" data-surface="inverse">
      <legend className="pl-trial-switcher__legend">Try a typeface</legend>
      {PAIRINGS.map(({ id, heading, text }) => (
        <label key={id} className="pl-trial-switcher__option">
          <input
            className="pl-trial-switcher__input"
            type="radio"
            name="trial-typeface"
            checked={value === id}
            onChange={() => onValueChange(id)}
          />
          <span>
            {heading}
            <span className="pl-trial-switcher__text"> with {text}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Home page                                                                                    */
/* -------------------------------------------------------------------------------------------- */

const LINES = [
  'Hello. Hello.',
  'Use a token. Use a token.',
  'One ember button. One.',
  'A box in a box? In a box?',
  'I only repeat what’s in the docs.',
];

/** The Parley mark, with its seam on the seam of the page. Press it and it talks. */
function Parrot({ talking }: { talking: boolean }) {
  return (
    <svg
      className={cx('pl-trial-parrot', talking && 'pl-trial-parrot--talking')}
      viewBox="0 0 160 155"
      aria-hidden="true"
    >
      <path
        className="pl-trial-parrot__face"
        d="M89.95,5C51.75,8 31.25,39.7 29.75,63C25.5,129 89.95,132.47 89.95,132.47Z"
      />
      <path
        className="pl-trial-parrot__hood"
        d="M89.95,5c-83.2,0 -83.2,130 -83.2,150h83.2v-22.53c0,0 -64.45,-3.47 -60.2,-69.47c1.5,-23.31 22,-55 60.2,-58z"
      />
      <path
        className="pl-trial-parrot__eye"
        fillRule="evenodd"
        d="M53.87 56.27a12 12 0 1 0 24 0a12 12 0 1 0 -24 0ZM56.17 55.08a7.36 7.36 0 1 0 14.72 0a7.36 7.36 0 1 0 -14.72 0Z"
      />
      <path
        className="pl-trial-parrot__jaw"
        d="M89.95,132.47c0,0 14.3,0 25.05,-6.55c6.52,-3.98 9.58,-10.69 12.53,-22.45c-12.53,9.69 -16.52,-15.48 -37.58,-18.37z"
      />
      <path
        className="pl-trial-parrot__beak"
        d="M89.95,5c35.36,0 63.3,33 63.3,63c0,30 -14.78,42.33 -14.78,42.33c0,-42.33 -28.22,-36.33 -48.52,-23.18z"
      />
    </svg>
  );
}

function Hero() {
  const [presses, setPresses] = useState(0);
  return (
    <header className="pl-trial-hero">
      <div className="pl-trial-hero__main" data-surface="sky">
        <p className="pl-trial-hero__name">Parley</p>
        <div className="pl-trial-hero__words">
          <h1 className="pl-trial-hero__title">A design system that talks back</h1>
          <p className="pl-trial-hero__intro">
            Components, tokens and guidance that people and AI tools can both read, and ask
            questions of.
          </p>
          <Stack direction="row" gap={3}>
            <Button size="lg" href="#inside">
              See what’s inside
            </Button>
            <Button size="lg" variant="secondary" href="#ask">
              Ask it something
            </Button>
          </Stack>
        </div>
      </div>
      <div className="pl-trial-hero__side" data-surface="gold">
        <p className="pl-trial-bubble pl-trial-hero__bubble" data-surface="default" role="status">
          {presses === 0 ? 'Go on. Press the parrot.' : LINES[(presses - 1) % LINES.length]}
        </p>
      </div>
      <button
        type="button"
        className="pl-trial-hero__parrot"
        aria-label="Press the parrot"
        onClick={() => setPresses(presses + 1)}
      >
        {/* A new key restarts the blink and the beak on every press. */}
        <Parrot key={presses} talking={presses > 0} />
      </button>
    </header>
  );
}

/** A section as the Guardian lays one out: its name in a narrow column, stories beside it. */
function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section className="pl-trial-section" id={id} aria-label={title}>
      <h2 className="pl-trial-section__title">{title}</h2>
      <div className="pl-trial-section__content">{children}</div>
    </section>
  );
}

const docs = (name: string) => `/?path=/docs/components-${name}--docs`;

const BRIEFS = [
  ['Alert', 'alert', 'Says what just happened, with the status in its icon block.'],
  ['Dialog', 'dialog', 'One short decision that needs an answer before carrying on.'],
  ['Select', 'select', 'One choice from a list that’s too long for radios.'],
  ['Tabs', 'tabs', 'Related panels, without leaving the page.'],
] as const;

function Greeting() {
  const [name, setName] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setName(String(new FormData(event.currentTarget).get('name')).trim());
  };
  return (
    <form className="pl-trial-demo" onSubmit={submit}>
      <Stack gap={4}>
        <TextInput label="What’s your name?" name="name" autoComplete="off" />
        <Stack direction="row" gap={3}>
          <Button type="submit">Say hello</Button>
        </Stack>
        <div role="status">
          {name && (
            <p className="pl-trial-bubble">
              {name}? {name}? Hello, {name}.
            </p>
          )}
        </div>
      </Stack>
    </form>
  );
}

function Inside() {
  return (
    <Section id="inside" title="What’s inside">
      <article className="pl-trial-story pl-trial-story--lead">
        <div className="pl-trial-story__words">
          <h3 className="pl-trial-story__title">Every corner says whose turn it is</h3>
          <p>
            Things that speak have one deep corner. Things that listen are square. Click into the
            field and its corner opens, because now it’s your turn.
          </p>
        </div>
        <Greeting />
      </article>
      <article className="pl-trial-story pl-trial-story--half">
        <h3 className="pl-trial-story__title">Two colours, one job each</h3>
        <p>Ember acts. Petrol marks what you’ve chosen. Neither does the other’s job.</p>
        <div className="pl-trial-demo">
          <Stack direction="row" gap={6}>
            <Button>Save changes</Button>
            <Switch label="Email me about failures" defaultChecked />
          </Stack>
        </div>
      </article>
      <article className="pl-trial-story pl-trial-story--half">
        <h3 className="pl-trial-story__title">The same parts on any colour</h3>
        <p>Put a surface around something, and everything inside it adapts.</p>
        <ul className="pl-trial-swatches" aria-label="Surfaces">
          {(['sky', 'gold', 'leaf', 'inverse'] as const).map((surface) => (
            <li key={surface} className="pl-trial-swatches__item" data-surface={surface}>
              <Button size="sm" variant="secondary">
                {surface}
              </Button>
            </li>
          ))}
        </ul>
      </article>
      {BRIEFS.map(([name, slug, summary]) => (
        <article key={slug} className="pl-trial-story pl-trial-story--brief">
          <h3 className="pl-trial-story__title">
            <Link variant="subtle" href={docs(slug)} target="_top">
              {name}
            </Link>
          </h3>
          <p>{summary}</p>
        </article>
      ))}
    </Section>
  );
}

const QUESTIONS = [
  {
    question: 'How should I confirm a delete?',
    answer:
      'With a dialog and a danger button. The button that opens the dialog stays neutral, so red is saved for the moment that matters.',
  },
  {
    question: 'Switch or checkbox?',
    answer:
      'A switch takes effect straight away. A checkbox waits to be saved with the rest of the form.',
  },
  {
    question: 'Is there a carousel?',
    answer: 'No. There are 16 components, and that isn’t one of them.',
  },
];

function Ask() {
  const [asked, setAsked] = useState(0);
  return (
    <section className="pl-trial-ask" id="ask" data-surface="leaf" aria-labelledby="ask-title">
      <div className="pl-trial-ask__side">
        <h2 className="pl-trial-ask__title" id="ask-title">
          Ask it something
        </h2>
        <Stack gap={2}>
          {QUESTIONS.map(({ question }, i) => (
            <button
              key={question}
              type="button"
              className="pl-trial-ask__question"
              aria-pressed={asked === i}
              onClick={() => setAsked(i)}
            >
              {question}
            </button>
          ))}
        </Stack>
      </div>
      <div className="pl-trial-ask__main" role="status">
        <p key={asked} className="pl-trial-bubble pl-trial-bubble--large" data-surface="default">
          {QUESTIONS[asked].answer}
        </p>
      </div>
    </section>
  );
}

function Volumes() {
  return (
    <Section title="Three volumes">
      <article className="pl-trial-volume">
        <h3 className="pl-trial-volume__name">Quiet, for work</h3>
        <Alert variant="danger" title="3 deployments failed">
          All three stopped at the test step.
        </Alert>
      </article>
      <article className="pl-trial-volume">
        <h3 className="pl-trial-volume__name">Spoken, for reading</h3>
        <Stack gap={2}>
          <p className="pl-trial-volume__headline">Three deployments failed this morning</p>
          <p>They all stopped at the test step, within four minutes of each other.</p>
        </Stack>
      </article>
      <article className="pl-trial-volume pl-trial-volume--loud" data-surface="gold">
        <h3 className="pl-trial-volume__name">Loud, for showing off</h3>
        <p className="pl-trial-volume__shout">Three down</p>
      </article>
    </Section>
  );
}

export function TrialHome() {
  return (
    <div className="pl-trial">
      <Hero />
      <main className="pl-trial__main">
        <Inside />
        <Ask />
        <Volumes />
      </main>
      <footer className="pl-trial-footer" data-surface="inverse">
        <p className="pl-trial-footer__name">Parley</p>
        <p className="pl-trial-footer__note">
          The parrot is a macaw. It faces right, it has one seam, and it mostly repeats what it’s
          told.
        </p>
      </footer>
    </div>
  );
}
