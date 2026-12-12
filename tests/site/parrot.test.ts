import { describe, expect, it } from 'vitest';
import { greeting, nearestComponent, syllables, wordsFromPath } from '../../site/parrot';

// The 404 page's parrot: what it makes of an address.

const COMPONENTS = ['Button', 'Card', 'Checkbox', 'Select', 'Tabs', 'TextInput', 'Textarea'];

describe('an address', () => {
  it('is repeated back as words', () => {
    expect(greeting(wordsFromPath('/docs/my-lost_page.html'))).toBe(
      'My lost page? My lost page? Never heard of it.',
    );
  });

  it('can be empty, malformed or very long', () => {
    expect(wordsFromPath('/')).toBeUndefined();
    expect(wordsFromPath('/404.html')).toBeUndefined();
    expect(wordsFromPath('/%E0%A4%A')).toBe('%E0%A4%A');
    expect(wordsFromPath(`/${'a'.repeat(200)}`)).toHaveLength(24);
  });

  it('finds the component it probably meant', () => {
    expect(nearestComponent('buton', COMPONENTS)).toBe('Button');
    expect(nearestComponent('text input', COMPONENTS)).toBe('TextInput');
    expect(nearestComponent('cards', COMPONENTS)).toBe('Card');
  });

  it('makes no guess when nothing is close', () => {
    expect(nearestComponent('pricing', COMPONENTS)).toBeUndefined();
    expect(nearestComponent('a', COMPONENTS)).toBeUndefined();
  });
});

describe('the parrot', () => {
  it('never speaks for longer than it takes to read', () => {
    expect(syllables('Oi.')).toBe(1);
    expect(syllables('a long word '.repeat(20))).toBe(14);
  });
});
