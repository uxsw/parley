import { components, recipes } from '../site';

export interface Entry {
  name: string;
  summary: string;
  href: string;
}

export interface Group {
  /** Its address on the page. */
  id: string;
  title: string;
  text: string;
  entries: Entry[];
}

const plan = [
  {
    id: 'actions',
    title: 'Act and get around',
    text: 'For doing something, or going somewhere.',
    names: ['Button', 'Menu', 'Tabs', 'Link'],
  },
  {
    id: 'forms',
    title: 'Ask for information',
    text: 'For forms, settings and filters. Try one with your keyboard.',
    names: [
      'TextInput',
      'Select',
      'Combobox',
      'Textarea',
      'RadioGroup',
      'Checkbox',
      'Switch',
      'Fieldset',
    ],
  },
  {
    id: 'content',
    title: 'Show and tell',
    text: 'For information people read, compare or need to know about.',
    names: ['Table', 'Accordion', 'Card', 'Alert', 'Dialog', 'Skeleton'],
  },
  {
    id: 'ai',
    title: 'Work with AI',
    text: 'For asking AI something, and being clear about what it made. These examples don’t send anything to AI.',
    names: ['PromptField', 'AiAnswer', 'AiLabel'],
  },
  {
    id: 'layout',
    title: 'Put a page together',
    text: 'You don’t notice these on a page. They space things out, or sit inside the components above.',
    names: ['Stack', 'Grid', 'Container', 'Frame', 'MainNav', 'Field', 'Icon'],
  },
];

const grouped = plan.flatMap(({ names }) => names);
const left = components.filter(({ name }) => !grouped.includes(name)).map(({ name }) => name);
if (left.length) throw new Error(`Add to a group in www/src/library/groups.ts: ${left.join(', ')}`);

/** Every component by what it's for, then the recipes. */
export const groups: Group[] = [
  ...plan.map(({ names, ...group }) => ({
    ...group,
    entries: names.map((name) => {
      const entry = components.find((component) => component.name === name);
      if (!entry) throw new Error(`There’s no component called ${name}: www/src/library/groups.ts`);
      return entry;
    }),
  })),
  {
    id: 'recipes',
    title: 'Start from a recipe',
    text: 'Recipes are components already arranged for part of a page, so nobody has to work it out again.',
    entries: recipes,
  },
];
