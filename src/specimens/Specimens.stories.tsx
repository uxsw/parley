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
  Fieldset,
  Link,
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

/** Every component and its main variants on one screen, so they can be compared directly. */
export const Overview: Story = {
  parameters: { bleed: false },
  render: () => (
    <main className="specimen-sheet">
      <Stack gap={2}>
        <h1>Overview</h1>
        <p className="specimen-muted">
          Every component at a glance. Compare weight, shape and colour.
        </p>
      </Stack>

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
          <TextInput label="Disabled" disabled defaultValue="Can’t change this" />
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

      <section aria-label="Surfaces">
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

const APPLICATIONS = [
  {
    ref: 'LIC-20481',
    name: 'Amira Haddad',
    type: 'Premises licence',
    date: '2 Dec 2026',
    status: 'Needs action',
    tone: 'warning',
  },
  {
    ref: 'LIC-20477',
    name: 'Tom Okafor',
    type: 'Personal licence',
    date: '1 Dec 2026',
    status: 'In review',
    tone: 'info',
  },
  {
    ref: 'LIC-20462',
    name: 'Priya Shah',
    type: 'Temporary event',
    date: '28 Nov 2026',
    status: 'Approved',
    tone: 'success',
  },
  {
    ref: 'LIC-20455',
    name: 'Gareth Evans',
    type: 'Premises licence',
    date: '27 Nov 2026',
    status: 'Refused',
    tone: 'danger',
  },
  {
    ref: 'LIC-20449',
    name: 'Mei Lin',
    type: 'Personal licence',
    date: '25 Nov 2026',
    status: 'Approved',
    tone: 'success',
  },
] as const;

// Status colour only where the note says something good or bad, always with an icon, so the
// meaning never rests on colour alone.
const STATS = [
  {
    label: 'Received this month',
    value: '128',
    note: (
      <p className="specimen-delta">
        <ArrowUp aria-hidden /> 12% on November
      </p>
    ),
  },
  {
    label: 'In review',
    value: '24',
    note: (
      <p className="specimen-delta specimen-delta--danger">
        <WarningFilled aria-hidden /> 6 overdue
      </p>
    ),
  },
  {
    label: 'Approved',
    value: '91',
    note: <p className="specimen-muted">71% of decisions</p>,
  },
  {
    label: 'Average decision time',
    value: '17 days',
    note: (
      <p className="specimen-delta specimen-delta--success">
        <CheckmarkFilled aria-hidden /> 11 days inside target
      </p>
    ),
  },
];

// Applications received per week, oldest first. The last one is this week.
const WEEKLY = [22, 26, 24, 31, 28, 30, 27, 33, 29, 35, 32, 38];

/** One series of columns: past weeks recede, this week is the accent and carries the label. */
function WeeklyChart() {
  const max = Math.max(...WEEKLY);
  return (
    <figure className="specimen-chart">
      <figcaption className="specimen-chart__caption">
        <h2 className="specimen-stat__label">Received per week</h2>
        <p className="specimen-muted">Last 12 weeks</p>
      </figcaption>
      <div className="specimen-chart__plot" aria-hidden="true">
        {WEEKLY.map((count, i) => {
          const current = i === WEEKLY.length - 1;
          return (
            <div key={i} className="specimen-chart__slot" data-value={count}>
              {current && <span className="specimen-chart__value">{count}</span>}
              {/* Data geometry: the one inline style, since the height is the value itself. */}
              <div
                className={`specimen-chart__bar${current ? ' specimen-chart__bar--current' : ''}`}
                style={{ blockSize: `${(count / max) * 100}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="specimen-chart__axis" aria-hidden="true">
        <span>12 weeks ago</span>
        <span>This week</span>
      </div>
      <table className="pl-visually-hidden">
        <caption>Applications received per week, last 12 weeks</caption>
        <thead>
          <tr>
            <th scope="col">Week</th>
            <th scope="col">Received</th>
          </tr>
        </thead>
        <tbody>
          {WEEKLY.map((count, i) => (
            <tr key={i}>
              <th scope="row">
                {i === WEEKLY.length - 1 ? 'This week' : `${WEEKLY.length - 1 - i} weeks ago`}
              </th>
              <td>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function ApplicationsTable() {
  const [withdrawing, setWithdrawing] = useState<string | null>(null);
  const close = () => setWithdrawing(null);
  return (
    <>
      <table className="specimen-table">
        <caption className="pl-visually-hidden">Applications</caption>
        <thead>
          <tr>
            <th scope="col">Reference</th>
            <th scope="col">Applicant</th>
            <th scope="col">Type</th>
            <th scope="col">Submitted</th>
            <th scope="col">Status</th>
            <th scope="col">
              <span className="pl-visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {APPLICATIONS.map((a) => (
            <tr key={a.ref}>
              <td className="specimen-table__ref">{a.ref}</td>
              <td>
                <Link href={`#${a.ref}`}>{a.name}</Link>
              </td>
              <td>{a.type}</td>
              <td>{a.date}</td>
              <td>
                <span className={`specimen-tag specimen-tag--${a.tone}`}>{a.status}</span>
              </td>
              <td className="specimen-table__action">
                <Button size="sm" variant="tertiary" onClick={() => setWithdrawing(a.ref)}>
                  Withdraw<span className="pl-visually-hidden"> {a.ref}</span>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Dialog
        open={withdrawing !== null}
        onClose={close}
        title="Withdraw this application?"
        size="sm"
        footer={
          <Stack direction="row" gap={3}>
            <Button onClick={close}>Withdraw</Button>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
          </Stack>
        }
      >
        <p>{withdrawing} will be closed and the applicant told by email. You can’t undo this.</p>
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
          Licensing
        </a>
        <nav aria-label="Main">
          <ul className="specimen-nav">
            <li>
              <a className="specimen-nav__link" href="#applications" aria-current="page">
                Applications
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#premises">
                Premises
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#reports">
                Reports
              </a>
            </li>
          </ul>
        </nav>
        <div className="specimen-app__header-end">
          <Button size="sm" variant="tertiary" iconStart={<UserAvatar />}>
            Jo Bloggs
          </Button>
        </div>
      </header>

      <div className="specimen-app__body">
        <nav aria-label="Applications" className="specimen-app__sidebar" data-surface="subtle">
          <ul className="specimen-nav specimen-nav--vertical">
            <li>
              <a className="specimen-nav__link" href="#overview">
                <DashboardIcon /> Overview
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#all" aria-current="page">
                <Folder /> All applications
              </a>
            </li>
            <li>
              <a className="specimen-nav__link" href="#drafts">
                <Document /> Drafts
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
              <h1>Applications</h1>
              <p className="specimen-muted">All licence applications for Westbridge Council.</p>
            </Stack>
            <Stack direction="row" gap={2}>
              <Button variant="secondary" iconStart={<Download />}>
                Export
              </Button>
              <Button iconStart={<Add />}>New application</Button>
            </Stack>
          </div>

          <Alert variant="warning" title="3 applications need action">
            Their 28-day decision deadline is this week. <Link href="#needs-action">Show them</Link>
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
            label="Filter applications"
            items={[
              { value: 'all', label: 'All', content: <ApplicationsTable /> },
              {
                value: 'action',
                label: 'Needs action',
                content: <p>Applications waiting on you.</p>,
              },
              { value: 'closed', label: 'Closed', content: <p>Decided and withdrawn.</p> },
            ]}
          />
        </main>
      </div>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Withdraw LIC-20481' });
    await userEvent.click(trigger);
    const dialog = await canvas.findByRole('dialog', { name: 'Withdraw this application?' });
    await expect(dialog.matches(':modal')).toBe(true);
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    await expect(trigger).toHaveFocus();
  },
};

/* -------------------------------------------------------------------------------------------- */
/* Form                                                                                         */
/* -------------------------------------------------------------------------------------------- */

/** A settings form on a subtle page: every field type, grouped, with an error summary. */
export const Form: Story = {
  render: () => (
    <div className="specimen-form-page" data-surface="subtle">
      <main className="specimen-form-page__panel" data-surface="default">
        <form noValidate>
          <Stack gap={8}>
            <Stack gap={3}>
              <Stack gap={2}>
                <p className="specimen-kicker">Settings · API keys</p>
                <h1>Create an API key</h1>
              </Stack>
              <p className="specimen-muted">
                Keys let scripts and services use this workspace. You’ll see the key once, when it’s
                created.
              </p>
            </Stack>

            <Alert variant="danger" title="1 field needs attention" headingLevel={2}>
              <p>
                <a href="#specimen-ip-range">Allowed IP range</a>: use CIDR notation, like
                10.0.0.0/24.
              </p>
            </Alert>

            <Fieldset legend="Key details">
              <Stack gap={5}>
                <TextInput label="Name" defaultValue="Deploy bot" />
                <TextInput
                  id="specimen-ip-range"
                  label="Allowed IP range"
                  defaultValue="10.0.0/24"
                  error="Enter a range in CIDR notation, like 10.0.0.0/24"
                />
                <TextInput
                  label="Contact email"
                  type="email"
                  autoComplete="email"
                  hint="Who we tell if this key is used from somewhere new"
                />
              </Stack>
            </Fieldset>

            <RadioGroup
              legend="Environment"
              name="specimen-environment"
              options={[
                { value: 'test', label: 'Test' },
                {
                  value: 'live',
                  label: 'Live',
                  hint: 'Live keys read and change real data',
                },
              ]}
            />

            <Select
              label="Expires"
              hint="Shorter is safer. You can rotate the key at any time."
              placeholder="Choose when"
              options={[
                { value: '30', label: 'In 30 days' },
                { value: '90', label: 'In 90 days' },
                { value: '365', label: 'In 1 year' },
                { value: 'never', label: 'Never' },
              ]}
            />

            <CheckboxGroup
              legend="Permissions"
              hint="Give the key only what it needs"
              name="specimen-permissions"
              options={[
                { value: 'read', label: 'Read projects and deployments' },
                { value: 'write', label: 'Create and change deployments' },
                { value: 'members', label: 'Manage members' },
              ]}
            />

            <Textarea label="Notes" hint="What uses this key, and why. Admins can see this." />

            <Switch label="Email me a week before this key expires" defaultChecked />

            <Stack direction="row" gap={3}>
              <Button type="submit">Create key</Button>
              <Button variant="tertiary">Cancel</Button>
            </Stack>
          </Stack>
        </form>
      </main>
    </div>
  ),
};

/* -------------------------------------------------------------------------------------------- */
/* Article                                                                                      */
/* -------------------------------------------------------------------------------------------- */

/** Long-form content on the content type scale, with a callout, a ruled list and a footer. */
export const Article: Story = {
  render: () => (
    <div className="specimen-article" data-type-scale="content">
      <main className="specimen-article__main">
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
            Replace a key without downtime: create the new one, move your services over, then revoke
            the old one.
          </p>
          <p className="specimen-muted">Updated 3 December 2026</p>
        </Stack>

        <h2>When to rotate</h2>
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
          Any request that uses a revoked key fails at once. Check the old key has no traffic before
          you revoke it.
        </Alert>

        <h2>How to rotate a key</h2>
        <p>
          Create a new key with the same permissions, then update each service to read it from its
          secret store. Keys start <code>pl_live_</code> or <code>pl_test_</code>, so you can tell
          them apart in config.
        </p>
        <h3>Check nothing still uses the old key</h3>
        <p>
          The Last used column shows when each key last made a request. Revoke the old key once it
          has been unused for a day.
        </p>
        <div>
          <Button>Create a new key</Button>
        </div>

        <section aria-labelledby="related-heading">
          <Stack gap={4}>
            <h2 id="related-heading">Related</h2>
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
          </Stack>
        </section>
      </main>

      <footer className="specimen-article__footer" data-surface="inverse">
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
