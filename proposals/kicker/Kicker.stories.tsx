import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../../src';
import { proposalDecorator } from '../../src/stories/proposal';
import { Kicker } from './Kicker';
import './_kicker.scss';

const meta = {
  title: 'Proposals/Kicker',
  component: Kicker,
  // 'proposal' keeps these stories out of `npm test`; `npm run test:proposals` runs them.
  tags: ['proposal'],
  decorators: [proposalDecorator('kicker')],
  args: { children: 'Settings · API keys' },
} satisfies Meta<typeof Kicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A page heading today, and with a kicker above it. */
export const Comparison: Story = {
  render: () => (
    <div className="sb-compare">
      <Stack gap={3}>
        <strong>Current: heading alone</strong>
        <hgroup className="pl-stack pl-stack--gap-2">
          <h1>API keys</h1>
          <p>Keys let your services call the acme API.</p>
        </hgroup>
      </Stack>
      <Stack gap={3}>
        <strong>Proposed: kicker above the heading</strong>
        <hgroup className="pl-stack pl-stack--gap-2">
          <Kicker>Settings · API keys</Kicker>
          <h1>API keys</h1>
          <p>Keys let your services call the acme API.</p>
        </hgroup>
      </Stack>
    </div>
  ),
};

export const Default: Story = {};

/** Above a page heading, grouped with it in an hgroup so it belongs to the heading. */
export const AboveAHeading: Story = {
  name: 'Above a heading',
  render: (args) => (
    <hgroup className="pl-stack pl-stack--gap-2">
      <Kicker {...args}>Guide · Security</Kicker>
      <h1>Rotating API keys</h1>
    </hgroup>
  ),
};

/** On its own as the label of a small section, such as a table of contents. */
export const AsASectionLabel: Story = {
  name: 'As a section label',
  render: (args) => (
    <nav aria-labelledby="kicker-toc" className="pl-stack pl-stack--gap-3">
      <Kicker {...args} id="kicker-toc">
        On this page
      </Kicker>
      <ul className="pl-stack pl-stack--gap-2">
        <li>
          <a href="#before">Before you start</a>
        </li>
        <li>
          <a href="#rotate">Rotate the key</a>
        </li>
        <li>
          <a href="#revoke">Revoke the old key</a>
        </li>
      </ul>
    </nav>
  ),
};

/** Every surface, to check the colour on each. */
export const OnEverySurface: Story = {
  name: 'On every surface',
  render: (args) => (
    <Stack gap={3}>
      {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
        <div key={surface} data-surface={surface} className="sb-surface">
          <hgroup className="pl-stack pl-stack--gap-2">
            <Kicker {...args}>Workspace · acme-prod</Kicker>
            <h2>Deployments</h2>
          </hgroup>
        </div>
      ))}
    </Stack>
  ),
};
