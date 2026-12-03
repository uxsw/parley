import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Stack } from '../Stack/Stack';
import { Tabs } from './Tabs';

const items = [
  {
    value: 'details',
    label: 'Details',
    content: <p>Your name, date of birth and contact details.</p>,
  },
  {
    value: 'address',
    label: 'Address',
    content: <p>Where you live and how long you’ve lived there.</p>,
  },
  { value: 'documents', label: 'Documents', content: <p>Upload proof of identity and address.</p> },
];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { label: 'Application sections', items },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Arrow keys move between tabs and show the matching panel.
  play: async ({ canvas, userEvent }) => {
    const tabs = canvas.getAllByRole('tab');
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(tabs[0]);
    await userEvent.keyboard('{ArrowRight}');
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    await expect(tabs[1]).toHaveFocus();
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Where you live');
  },
};

export const ManyTabs: Story = {
  name: 'Many tabs (scrolls)',
  args: {
    items: [
      'Overview',
      'Activity',
      'Members',
      'Billing',
      'Integrations',
      'Security',
      'Advanced',
    ].map((t) => ({
      value: t.toLowerCase(),
      label: t,
      content: <p>{t} settings.</p>,
    })),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '28rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const OnEverySurface: Story = {
  name: 'On every surface',
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap={4}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((s) => (
        <div key={s} data-surface={s} className="sb-surface">
          <Tabs label={`Sections on ${s}`} items={items} />
        </div>
      ))}
    </Stack>
  ),
};
