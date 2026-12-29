// What the parrot says. Plain functions, no page: tested in tests/site/parrot.test.ts.

/** Storybook's address for a component's docs page. */
export const docsUrl = (component: string) =>
  `/storybook/?path=/docs/${component === 'Stack' ? 'layout' : 'components'}-${component.toLowerCase()}--docs`;

const letters = (text: string) => text.toLowerCase().replace(/[^a-z]/g, '');

/** How many single-letter edits turn one word into another. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const swap = row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      next[j] = Math.min(swap, row[j] + 1, next[j - 1] + 1);
    }
    row = next;
  }
  return row[b.length];
}

/** The component a word was probably meant to be: "buton", "Buttons" and "text-input" all count. */
export function nearestComponent(text: string, components: string[]) {
  const word = letters(text);
  if (word.length < 3) return undefined;
  const [best] = components
    .map((name) => ({ name, off: distance(word, letters(name)) }))
    .sort((a, b) => a.off - b.off);
  // Two slips at most, and fewer in a short word, or "card" would match "cart", "care" and "bar".
  return best && best.off <= (word.length < 5 ? 1 : 2) ? best.name : undefined;
}

/** The last part of an address as words, or undefined if there's nothing worth repeating. */
export function wordsFromPath(pathname: string) {
  let path = pathname;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    // A malformed address. The parrot repeats it as it is.
  }
  const last = path.split('/').filter(Boolean).pop() ?? '';
  const words = last
    .replace(/\.[a-z]{2,5}$/i, '')
    .replace(/[-_+\s]+/g, ' ')
    .trim();
  if (!words || words === '404') return undefined;
  return words.length > 24 ? `${words.slice(0, 23).trim()}…` : words;
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function greeting(words: string | undefined) {
  if (!words) return 'Page? Page? Never heard of it.';
  return `${capital(words)}? ${capital(words)}? Never heard of it.`;
}

/** Roughly how many times a beak opens to say something. */
export const syllables = (text: string) => Math.min(text.match(/[aeiouy]+/gi)?.length ?? 1, 14);

/**
 * What happens when you feed it. Each bite has what the parrot says, and the caption under it.
 * Two crackers, three bites each: five bites here, and the sixth is the one that fills it up.
 */
export const FEEDING = {
  notices: 'Is that a cracker?',
  bites: [
    { says: 'Cracker! Cracker!', caption: 'It’s warming up' },
    { says: 'I did see your page, you know.', caption: 'Go on' },
    { says: 'It went… no, it’s gone. Another cracker?', caption: 'It’s nearly there' },
    { says: 'It was flat. White. Lots of words on it.', caption: 'Promising' },
    { says: 'It said “Page? Page?” No, that was me.', caption: 'One more should do it' },
  ],
  full: { says: '(The parrot isn’t dead. It’s full.)', caption: 'That was a waste of crackers' },
  revived: {
    says: 'Sorry, what was the question?',
    caption: 'It says it has room for one more',
  },
};

/** Bites in a cracker. */
export const BITES = 3;
