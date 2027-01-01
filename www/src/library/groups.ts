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
  text?: string;
  entries: Entry[];
}

const plan: (Omit<Group, 'entries'> & { names: string[] })[] = [
  {
    id: 'actions',
    title: 'Actions and navigation',
    names: ['Button', 'Menu', 'Tabs', 'Link'],
  },
  {
    id: 'forms',
    title: 'Forms',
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
    title: 'Content and feedback',
    names: ['Table', 'Accordion', 'Card', 'Alert', 'Dialog', 'Skeleton'],
  },
  {
    id: 'ai',
    title: 'AI',
    text: 'These examples don’t send anything to AI.',
    names: ['PromptField', 'AiAnswer', 'AiLabel'],
  },
  {
    id: 'layout',
    title: 'Layout and parts',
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
    title: 'Recipes',
    text: 'Components already arranged for part of a page.',
    // Header first, as on a page.
    entries: ['Header', 'Footer']
      .map((name) => recipes.find((r) => r.name === name)!)
      .concat(recipes.filter(({ name }) => !['Header', 'Footer'].includes(name))),
  },
];
