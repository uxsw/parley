import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { useState, type ReactNode } from 'react';
import {
  Add,
  ArrowUp,
  CheckmarkFilled,
  Dashboard as DashboardIcon,
  Document,
  Download,
  Folder,
  Settings,
  UserAvatar,
  WarningFilled,
} from '@carbon/icons-react';
import {
  Alert,
  Button,
  Card,
  CheckboxGroup,
  Dialog,
  Icon,
  Link,
  Menu,
  RadioGroup,
  Select,
  Stack,
  Switch,
  Tabs,
  Textarea,
  TextInput,
} from '../index';
import './specimens.css';

// Specimen pages: the components together in realistic layouts, for judging the visual language
// as a whole. Switch theme and surface in the toolbar. See "About specimens".
const meta: Meta = {
  title: 'Specimens/Pages',
  parameters: { bleed: true },
};
export default meta;

type Story = StoryObj;

/* -------------------------------------------------------------------------------------------- */
/* Overview                                                                                     */
/* -------------------------------------------------------------------------------------------- */

function Tile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="specimen-sheet__tile" aria-label={label}>
      <h2 className="specimen-sheet__label">{label}</h2>
      {children}
    </section>
  );
}

/** brand/parley-mark-inline.svg, with classes so it can take the surface's colours and blink. */
function ParleyMark() {
  return (
    <svg className="specimen-mark" viewBox="0 0 160 160" aria-hidden="true">
      <path d="M89.95,5c-83.2,0 -83.2,130 -83.2,150h83.2v-22.53c0,0 -64.45,-3.47 -60.2,-69.47c1.5,-23.31 22,-55 60.2,-58z" />
      <path
        className="specimen-mark__eye"
        fillRule="evenodd"
        d="M53.87 56.27a12 12 0 1 0 24 0a12 12 0 1 0 -24 0ZM56.17 55.08a7.36 7.36 0 1 0 14.72 0a7.36 7.36 0 1 0 -14.72 0Z"
      />
      <path
        className="specimen-mark__beak"
        d="M89.95,5c35.36,0 63.3,33 63.3,63c0,30 -14.78,42.33 -14.78,42.33c0,-42.33 -28.22,-36.33 -48.52,-23.18zM89.95,132.47c0,0 14.3,0 25.05,-6.55c6.52,-3.98 9.58,-10.69 12.53,-22.45c-12.53,9.69 -16.52,-15.48 -37.58,-18.37z"
      />
    </svg>
  );
}

/** Every component and its main variants on one screen, so they can be compared directly. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <main className="specimen-sheet">
      <div className="specimen-sheet__header">
        <ParleyMark />
        <Stack gap={2}>
          <h1>Overview</h1>
          <p className="specimen-muted">
            Every component at a glance. Compare weight, shape and colour.
          </p>
        </Stack>
      </div>

      <div className="specimen-sheet__grid">
        <Tile label="Type">
          <Stack gap={3}>
            <p className="specimen-type specimen-type--h1">Heading 1</p>
            <p className="specimen-type specimen-type--h2">Heading 2</p>
            <p className="specimen-type specimen-type--h3">Heading 3</p>
            <p>
              Body text at the UI size, with <Link href="#type">a link</Link> and{' '}
              <code>inline code</code>.
            </p>
            <p className="specimen-muted">Subtle text for hints and metadata.</p>
          </Stack>
        </Tile>

        <Tile label="Buttons">
          <Stack direction="row" gap={2}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button variant="danger">Danger</Button>
          </Stack>
          <Stack direction="row" gap={2}>
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
          </Stack>
          <Stack direction="row" gap={2}>
            <Button iconStart={<Add />}>With icon</Button>
            <Button shape="round" variant="secondary">
              Round
            </Button>
            <Button disabled>Disabled</Button>
          </Stack>
        </Tile>

        <Tile label="Text fields">
          <TextInput label="Label" hint="Hint text" />
          <TextInput label="With an error" defaultValue="jo@" error="Enter a full email address" />
          <TextInput label="Search" type="search" defaultValue="Invoice" />
          <TextInput label="Read only" readOnly defaultValue="HDJ2123F" />
          <TextInput label="Disabled" disabled defaultValue="Can’t change this" />
          <Textarea label="Longer answer" rows={3} characterLimit={500} />
        </Tile>

        <Tile label="Choices">
          <Select
            label="Select"
            placeholder="Choose one"
            options={[
              { value: 'a', label: 'Option A' },
              { value: 'b', label: 'Option B' },
            ]}
          />
          <CheckboxGroup
            legend="Checkboxes"
            name="overview-checkbox"
            inline
            defaultValue={['a']}
            options={[
              { value: 'a', label: 'Checked' },
              { value: 'b', label: 'Unchecked' },
            ]}
          />
          <RadioGroup
            legend="Radios"
            name="overview-radio"
            inline
            defaultValue="a"
            options={[
              { value: 'a', label: 'Selected' },
              { value: 'b', label: 'Not selected' },
            ]}
          />
          <Switch label="Switch" defaultChecked />
        </Tile>

        <Tile label="Alerts">
          <Alert variant="info" title="Information" headingLevel={3}>
            Something worth knowing.
          </Alert>
          <Alert variant="success" title="Success" headingLevel={3}>
            It worked.
          </Alert>
          <Alert variant="warning" title="Warning" headingLevel={3}>
            Check this first.
          </Alert>
          <Alert variant="danger" title="Error" headingLevel={3}>
            Something went wrong.
          </Alert>
        </Tile>

        <Tile label="Cards">
          <Card title="Plain card" headingLevel={3}>
            <p>Content grouped in a card.</p>
          </Card>
          <Card title="Link card" headingLevel={3} href="#cards">
            <p>The whole card is a link.</p>
          </Card>
          <Card
            title="Card with footer"
            headingLevel={3}
            footer={
              <Button size="sm" variant="secondary">
                Action
              </Button>
            }
          >
            <p>With an action below.</p>
          </Card>
          <Card title="Brand card" headingLevel={3} surface="brand" href="#cards">
            <p>The one to notice first.</p>
          </Card>
        </Tile>

        <Tile label="Tabs">
          <Tabs
            label="Example tabs"
            items={[
              { value: 'one', label: 'First', content: <p>First panel.</p> },
              { value: 'two', label: 'Second', content: <p>Second panel.</p> },
              { value: 'three', label: 'Third', content: <p>Third panel.</p> },
            ]}
          />
        </Tile>

        <Tile label="Links">
          <p>
            <Link href="#links">Default link</Link>
          </p>
          <p>
            <Link href="#links" variant="subtle">
              Subtle link
            </Link>
          </p>
          <p>
            <Link href="https://example.com" external>
              External link
            </Link>
          </p>
        </Tile>
      </div>

      <section aria-label="Surfaces" className="specimen-sheet__tile">
        <Stack gap={4}>
          <h2 className="specimen-sheet__label">Surfaces</h2>
          <div className="specimen-sheet__surfaces">
            {(['default', 'subtle', 'inverse', 'brand'] as const).map((surface) => (
              <div key={surface} data-surface={surface} className="specimen-sheet__surface">
                <p>
                  <strong>{surface}</strong> surface with <Link href="#surfaces">a link</Link>.
                </p>
                <TextInput label={`Field on ${surface}`} size="sm" />
                <Stack direction="row" gap={2}>
                  <Button size="sm">Primary</Button>
                  <Button size="sm" variant="secondary">
                    Secondary
                  </Button>
                </Stack>
              </div>
            ))}
          </div>
        </Stack>
      </section>
    </main>
  ),
};

/* -------------------------------------------------------------------------------------------- */
/* Dashboard                                                                                    */
/* -------------------------------------------------------------------------------------------- */

const DEPLOYMENTS = [
  {
    id: 'dpl_8f2c1a',
    project: 'web',
    branch: 'main',
    created: '8 Dec, 14:02',
    status: 'Building',
    tone: 'info',
  },
  {
    id: 'dpl_7d91e4',
    project: 'api',
    branch: 'fix/rate-limit',
    created: '8 Dec, 13:47',
    status: 'Failed',
    tone: 'danger',
  },
  {
    id: 'dpl_7c03b2',
    project: 'web',
    branch: 'main',
    created: '8 Dec, 11:20',
    status: 'Ready',
    tone: 'success',
  },
  {
    id: 'dpl_6e58a9',
    project: 'docs',
    branch: 'release/4.2',
    created: '7 Dec, 17:05',
    status: 'Queued',
    tone: 'warning',
  },
  {
    id: 'dpl_6a1f07',
    project: 'api',
    branch: 'main',
    created: '7 Dec, 09:31',
    status: 'Ready',
    tone: 'success',
  },
] as const;

// Status colour only where the note says something good or bad, always with an icon, so the
// meaning never rests on colour alone.
const STATS = [
  {
    label: 'Deployments this month',
    value: '128',
    note: (
      <p className="specimen-delta">
        <ArrowUp aria-hidden /> 12% on November
      </p>
    ),
  },
  {
    label: 'Failed',
    value: '6',
    note: (
      <p className="specimen-delta specimen-delta--danger">
        <WarningFilled aria-hidden /> 3 today
      </p>
    ),
  },
  {
    label: 'Success rate',
    value: '95%',
    note: <p className="specimen-muted">122 of 128 builds</p>,
  },
  {
    label: 'Median build time',
    value: '2m 14s',
    note: (
      <p className="specimen-delta specimen-delta--success">
        <CheckmarkFilled aria-hidden /> 46s under budget
      </p>
    ),
  },
];

// Deployments per week, oldest first. The last one is this week.
const WEEKLY = [22, 26, 24, 31, 28, 30, 27, 33, 29, 35, 32, 38];

/** One series of columns: past weeks recede, this week is the accent and carries the label. */
function WeeklyChart() {
  // The scale runs to the next round number above the highest week, marked by one gridline.
  const scale = Math.ceil(Math.max(...WEEKLY) / 10) * 10;
  const weekName = (i: number) => {
    const ago = WEEKLY.length - 1 - i;
    return ago === 0 ? 'This week' : ago === 1 ? 'Last week' : `${ago} weeks ago`;
  };
  return (
    <figure className="specimen-chart">
      <figcaption className="specimen-chart__caption">
        <h2 className="specimen-stat__label">Deployments per week</h2>
        <p className="specimen-muted">Last 12 weeks</p>
      </figcaption>
      <div className="specimen-chart__plot" aria-hidden="true">
        <span className="specimen-chart__gridline">{scale}</span>
        {WEEKLY.map((count, i) => {
          const current = i === WEEKLY.length - 1;
          return (
            <div
              key={i}
              className={`specimen-chart__slot${current ? ' specimen-chart__slot--current' : ''}`}
              data-value={count}
            >
              {current && <span className="specimen-chart__value">{count}</span>}
              {/* Data geometry: the one inline style, since the height is the value itself. */}
              <div
                className={`specimen-chart__bar${current ? ' specimen-chart__bar--current' : ''}`}
                style={{ blockSize: `${(count / scale) * 100}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="specimen-chart__axis" aria-hidden="true">
        <span>12 weeks ago</span>
        <span>This week</span>
      </div>
      {/* The data for screen readers. Wrapped, because a table ignores the 1px clip size. */}
      <div className="pl-visually-hidden">
        <table>
          <caption>Deployments per week, last 12 weeks</caption>
          <thead>
            <tr>
              <th scope="col">Week</th>
              <th scope="col">Deployments</th>
            </tr>
          </thead>
          <tbody>
            {WEEKLY.map((count, i) => (
              <tr key={i}>
                <th scope="row">{weekName(i)}</th>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function DeploymentsTable() {
  const [cancelling, setCancelling] = useState<string | null>(null);
  const close = () => setCancelling(null);
  return (
    <>
      <table className="specimen-table">
        <caption className="pl-visually-hidden">Deployments</caption>
        <thead>
          <tr>
            <th scope="col">Deployment</th>
            <th scope="col">Project</th>
            <th scope="col">Branch</th>
            <th scope="col">Created</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {DEPLOYMENTS.map((d) => (
            <tr key={d.id}>
              <td className="specimen-table__ref">{d.id}</td>
              <td>
                <Link href={`#${d.project}`}>{d.project}</Link>
              </td>
              <td className="specimen-table__ref">{d.branch}</td>
              <td>{d.created}</td>
              <td>
                <span className={`specimen-tag specimen-tag--${d.tone}`}>{d.status}</span>
              </td>
              <td className="specimen-table__action">
                {/* Only a build that hasn't finished can be cancelled. */}
                {(d.status === 'Building' || d.status === 'Queued') && (
                  <Button size="sm" variant="tertiary" onClick={() => setCancelling(d.id)}>
                    Cancel<span className="pl-visually-hidden"> {d.id}</span>
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Dialog
        open={cancelling !== null}
        onClose={close}
        title="Cancel this build?"
        size="sm"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep building
            </Button>
            <Button variant="danger" onClick={close}>
              Cancel build
            </Button>
          </>
        }
      >
        <p>{cancelling} stops now and nothing is deployed. You can redeploy at any time.</p>
      </Dialog>
    </>
  );
}

/** A dense app screen: header, side navigation, stats, a table, tabs and a dialog. */
export const Dashboard: Story = {
  render: () => (
    <div className="specimen-app">
      <header className="specimen-app__header">
        <a className="specimen-app__brand" href="#home">
          acme
        </a>
        <nav aria-label="Main">
          <ul className="specimen-nav">
            <li>
              <a className="specimen-nav__link" href="#deployments" aria-current="page">
                Deployments
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#projects">
                Projects
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#usage">
                Usage
              </a>
            </li>
          </ul>
        </nav>
        <div className="specimen-app__header-end">
          <Menu
            size="sm"
            align="end"
            trigger={
              <Button
                size="sm"
                variant="tertiary"
                iconStart={<UserAvatar />}
                iconEnd={<Icon name="chevron-down" />}
              >
                Jo Bloggs
              </Button>
            }
            items={[
              {
                items: [
                  { label: 'Your profile', href: '#profile' },
                  { label: 'Settings', href: '#settings' },
                ],
              },
              { items: [{ label: 'Sign out' }] },
            ]}
          />
        </div>
      </header>

      <div className="specimen-app__body">
        <nav aria-label="Deployments" className="specimen-app__sidebar" data-surface="subtle">
          <ul className="specimen-nav specimen-nav--vertical">
            <li>
              <a className="specimen-nav__link" href="#overview">
                <DashboardIcon /> Overview
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#all" aria-current="page">
                <Folder /> All deployments
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#previews">
                <Document /> Previews
              </a>
            </li>
          </ul>
          <p className="specimen-nav__heading">Admin</p>
          <ul className="specimen-nav specimen-nav--vertical">
            <li>
              <a className="specimen-nav__link" href="#settings">
                <Settings /> Settings
              </a>
            </li>
          </ul>
        </nav>

        <main className="specimen-app__main">
          <div className="specimen-app__title-row">
            <Stack gap={1}>
              <p className="specimen-kicker">Workspace · acme-prod</p>
              <h1>Deployments</h1>
              <p className="specimen-muted">Every build and release across your projects.</p>
            </Stack>
            <Stack direction="row" gap={2}>
              <Button variant="secondary" iconStart={<Download />}>
                Export
              </Button>
              <Button iconStart={<Add />}>New deployment</Button>
            </Stack>
          </div>

          <Alert variant="warning" title="3 deployments failed today">
            All three stopped at the test step. <Link href="#failed">Show them</Link>
          </Alert>

          <ul className="specimen-stats" aria-label="Summary">
            {STATS.map(({ label, value, note }) => (
              // A hairline above each stat instead of a box: the number leads, the label is a
              // quiet caption above it.
              <li key={label} className="specimen-stats__item">
                <h2 className="specimen-stat__label">{label}</h2>
                <p className="specimen-stat">{value}</p>
                {note}
              </li>
            ))}
          </ul>

          <WeeklyChart />

          <Tabs
            label="Filter deployments"
            items={[
              { value: 'all', label: 'All', content: <DeploymentsTable /> },
              {
                value: 'production',
                label: 'Production',
                content: <p>Deployments from the main branch.</p>,
              },
              { value: 'failed', label: 'Failed', content: <p>Builds that didn’t finish.</p> },
            ]}
          />
        </main>
      </div>
    </div>
  ),
};

export const DashboardTest: Story = {
  ...Dashboard,
  // Storybook runs play as soon as a story opens, so this copy is only for npm test.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Cancel dpl_8f2c1a' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('dialog', { name: 'Cancel this build?' });
    await expect(dialog.matches(':modal')).toBe(true);
    await userEvent.click(within(dialog).getByRole('button', { name: 'Keep building' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
};

/* -------------------------------------------------------------------------------------------- */
/* Form                                                                                         */
/* -------------------------------------------------------------------------------------------- */

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  // A settings section: what it is on the left, the fields on the right, a hairline above.
  return (
    <section className="specimen-settings__section" aria-label={title}>
      <Stack gap={1}>
        <h2 className="specimen-settings__title">{title}</h2>
        <p className="specimen-muted">{description}</p>
      </Stack>
      <Stack gap={5}>{children}</Stack>
    </section>
  );
}

function Optional({ children }: { children: ReactNode }) {
  return (
    <>
      {children} <span className="specimen-optional">Optional</span>
    </>
  );
}

/** A settings page: sections in two columns on the page itself, one field in error. */
export const Form: Story = {
  render: () => (
    <main className="specimen-settings">
      <form noValidate>
        <Stack gap={10}>
          <Stack gap={2}>
            <p className="specimen-kicker specimen-kicker--signature">Settings · API keys</p>
            <h1>Create an API key</h1>
            <p className="specimen-muted">
              Keys let scripts and services use this workspace. You’ll see the key once, when it’s
              created.
            </p>
          </Stack>

          <div className="specimen-settings__sections">
            <Section
              title="Key details"
              description="A name your team will recognise, and where the key may be used from."
            >
              <TextInput label="Name" defaultValue="Deploy bot" />
              <TextInput
                label="Allowed IP range"
                defaultValue="10.0.0/24"
                error="Enter a range in CIDR notation, like 10.0.0.0/24"
              />
              <TextInput
                label={<Optional>Contact email</Optional>}
                type="email"
                autoComplete="email"
                hint="Who we tell if this key is used from somewhere new"
              />
            </Section>

            <Section
              title="Access"
              description="What the key can do, and for how long. Give it only what it needs."
            >
              <RadioGroup
                legend="Environment"
                name="specimen-environment"
                defaultValue="test"
                options={[
                  { value: 'test', label: 'Test', hint: 'Sample data only' },
                  { value: 'live', label: 'Live', hint: 'Reads and changes real data' },
                ]}
              />
              <CheckboxGroup
                legend="Permissions"
                name="specimen-permissions"
                options={[
                  { value: 'read', label: 'Read projects and deployments' },
                  { value: 'write', label: 'Create and change deployments' },
                  { value: 'members', label: 'Manage members' },
                ]}
              />
              <Select
                label="Expires"
                hint="Shorter is safer. You can rotate the key at any time."
                defaultValue="90"
                options={[
                  { value: '30', label: 'In 30 days' },
                  { value: '90', label: 'In 90 days' },
                  { value: '365', label: 'In 1 year' },
                  { value: 'never', label: 'Never' },
                ]}
              />
            </Section>

            <Section title="Notes and alerts" description="Context for the people who manage keys.">
              <Textarea
                label={<Optional>Notes</Optional>}
                hint="What uses this key, and why. Admins can see this."
              />
              <Switch label="Email me a week before this key expires" defaultChecked />
            </Section>
          </div>

          <div className="specimen-settings__actions">
            <Button variant="tertiary">Cancel</Button>
            <Button type="submit">Create key</Button>
          </div>
        </Stack>
      </form>
    </main>
  ),
};

/* -------------------------------------------------------------------------------------------- */
/* Article                                                                                      */
/* -------------------------------------------------------------------------------------------- */

/** Long-form content on the content type scale: ruled sections, numbered steps and a rail. */
export const Article: Story = {
  render: () => (
    <div className="specimen-article" data-type-scale="content">
      <main className="specimen-article__main">
        <div className="specimen-article__body">
          <nav aria-label="Breadcrumbs">
            <ol className="specimen-article__breadcrumbs">
              <li>
                <Link href="#docs">Docs</Link>
              </li>
              <li>
                <Link href="#security">Security</Link>
              </li>
            </ol>
          </nav>

          <Stack gap={4}>
            <Stack gap={2}>
              <p className="specimen-kicker">Guide · Security</p>
              <h1>Rotating API keys</h1>
            </Stack>
            <p className="specimen-article__lede">
              Replace a key without downtime: create the new one, move your services over, then
              revoke the old one.
            </p>
            <p className="specimen-muted">Updated 3 December 2026</p>
          </Stack>

          <section className="specimen-article__section" aria-labelledby="when">
            <h2 id="when">When to rotate</h2>
            <p>
              Rotate keys on a schedule, not only when something goes wrong. Set an expiry when you
              create a key and we’ll remind you before it lapses. See{' '}
              <Link href="#permissions">key permissions</Link> for what each key can do.
            </p>
            <ul>
              <li>every 90 days, or sooner for live keys</li>
              <li>when someone with access leaves the team</li>
              <li>straight away if a key may have leaked</li>
            </ul>
            <Alert variant="info" title="Revoking is instant">
              Any request that uses a revoked key fails at once. Check the old key has no traffic
              before you revoke it.
            </Alert>
          </section>

          <section className="specimen-article__section" aria-labelledby="how">
            <h2 id="how">How to rotate a key</h2>
            <ol className="specimen-steps">
              <li>
                <h3>Create a new key</h3>
                <p>
                  Give it the same permissions as the old one. Keys start <code>pl_live_</code> or{' '}
                  <code>pl_test_</code>, so you can tell them apart in config.
                </p>
              </li>
              <li>
                <h3>Move your services over</h3>
                <p>Update each service to read the new key from its secret store, then deploy.</p>
              </li>
              <li>
                <h3>Revoke the old key</h3>
                <p>
                  The keys table shows when each key last made a request. Revoke the old one once it
                  has been unused for a day.
                </p>
              </li>
            </ol>
            <div>
              <Button>Create a new key</Button>
            </div>
          </section>

          <section className="specimen-article__section" aria-labelledby="related">
            <h2 id="related">Related</h2>
            <ul className="specimen-ruled">
              <li>
                <Link href="#permissions">Key permissions</Link>
                <p className="specimen-muted">
                  What each permission allows, and the safe defaults.
                </p>
              </li>
              <li>
                <Link href="#audit-log">Audit log</Link>
                <p className="specimen-muted">Every request a key makes, kept for 90 days.</p>
              </li>
            </ul>
          </section>
        </div>

        <nav className="specimen-article__rail" aria-label="On this page">
          <p className="specimen-kicker">On this page</p>
          <ul className="specimen-ruled">
            <li>
              <Link href="#when" variant="subtle" aria-current="location">
                When to rotate
              </Link>
            </li>
            <li>
              <Link href="#how" variant="subtle">
                How to rotate a key
              </Link>
            </li>
            <li>
              <Link href="#related" variant="subtle">
                Related
              </Link>
            </li>
          </ul>
        </nav>
      </main>

      <footer className="specimen-article__footer" data-surface="subtle">
        <div className="specimen-article__footer-inner">
          <Link href="#status" variant="subtle">
            Status
          </Link>
          <Link href="#changelog" variant="subtle">
            Changelog
          </Link>
          <Link href="#privacy" variant="subtle">
            Privacy
          </Link>
        </div>
      </footer>
    </div>
  ),
};
