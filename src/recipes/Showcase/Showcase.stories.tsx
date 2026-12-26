import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Alert } from '../../components/Alert/Alert';
import { Button } from '../../components/Button/Button';
import { Select } from '../../components/Select/Select';
import { Stack } from '../../components/Stack/Stack';
import { Switch } from '../../components/Switch/Switch';
import { TextInput } from '../../components/TextInput/TextInput';
import { Showcase, type ShowcaseItem } from './Showcase';

const components: ShowcaseItem[] = [
  {
    title: 'Button',
    href: '#button',
    text: 'Lets people take an action, such as saving or submitting.',
    example: (
      <Stack direction="row" gap={3}>
        <Button>Publish</Button>
        <Button variant="secondary">Preview</Button>
      </Stack>
    ),
  },
  {
    title: 'TextInput',
    href: '#text-input',
    text: 'Lets people enter a single line of text, such as a name.',
    example: <TextInput label="Project name" />,
  },
  {
    title: 'Select',
    href: '#select',
    text: 'Lets people choose one option from a list that’s too long for radios.',
    example: (
      <Select
        label="Remind me"
        defaultValue="week"
        options={[
          { value: 'day', label: 'Every day' },
          { value: 'week', label: 'Every week' },
        ]}
      />
    ),
  },
  {
    title: 'Alert',
    href: '#alert',
    text: 'Tells people something important about what just happened.',
    example: (
      <Alert variant="success" title="Changes saved">
        Your page is up to date.
      </Alert>
    ),
  },
];

const details: ShowcaseItem[] = [
  {
    title: 'A corner that says it’s your turn',
    text: 'Click into the field and one corner opens.',
    example: <TextInput label="Your name" autoComplete="off" />,
  },
  {
    title: 'An eye that blinks when you choose',
    text: 'It only blinks when you change it.',
    example: <Switch label="Try me" />,
    align: 'center',
  },
];

const meta = {
  title: 'Recipes/Showcase',
  component: Showcase,
  args: { items: components },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'lg'] },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
    items: { control: false },
  },
} satisfies Meta<typeof Showcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  },
};

export const Large: Story = { args: { size: 'lg', items: details } };

export const Narrow: Story = {
  name: 'In a narrow space',
  args: { items: components.slice(0, 2) },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '20rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={0}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <Showcase items={components.slice(0, 2)} />
        </div>
      ))}
    </Stack>
  ),
};
