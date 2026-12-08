import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import { useState, type ReactNode } from 'react';
import {
  Add,
  Dashboard as DashboardIcon,
  Document,
  Download,
  Folder,
  Settings,
  UserAvatar,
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
            <p className="specimen-type specimen-type--4xl">Heading 1</p>
            <p className="specimen-type specimen-type--3xl">Heading 2</p>
            <p className="specimen-type specimen-type--2xl">Heading 3</p>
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
              <td>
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

          <ul className="specimen-grid" aria-label="Summary">
            {[
              ['Received this month', '128', '+12% on November'],
              ['In review', '24', '6 overdue'],
              ['Approved', '91', '71% of decisions'],
              ['Average decision time', '17 days', 'Target: 28 days'],
            ].map(([label, value, note]) => (
              // The number leads; the label is a quiet caption above it.
              <Card key={label} as="li">
                <Stack gap={1}>
                  <h2 className="specimen-stat__label">{label}</h2>
                  <p className="specimen-stat">{value}</p>
                  <p className="specimen-muted">{note}</p>
                </Stack>
              </Card>
            ))}
          </ul>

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

/** A long form on a subtle page: every field type, grouped, with an error summary. */
export const Form: Story = {
  render: () => (
    <div className="specimen-form-page" data-surface="subtle">
      <main className="specimen-form-page__panel" data-surface="default">
        <form noValidate>
          <Stack gap={8}>
            <Stack gap={3}>
              <Link href="#back">Back to applications</Link>
              <h1>Apply for a personal licence</h1>
              <p className="specimen-muted">
                It takes about 15 minutes. We’ll save your answers as you go.
              </p>
            </Stack>

            <Alert variant="danger" title="There is a problem" headingLevel={2}>
              <ul>
                <li>
                  <a href="#specimen-email">Enter an email address in the correct format</a>
                </li>
              </ul>
            </Alert>

            <Fieldset legend="Your details">
              <Stack gap={5}>
                <TextInput label="Full name" autoComplete="name" defaultValue="Jo Bloggs" />
                <TextInput
                  id="specimen-email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  defaultValue="jo@"
                  error="Enter an email address in the correct format, like name@example.com"
                />
                <TextInput
                  label="Phone number"
                  type="tel"
                  autoComplete="tel"
                  hint="We’ll only call if there’s a problem with your application"
                />
              </Stack>
            </Fieldset>

            <RadioGroup
              legend="Have you held a personal licence before?"
              name="specimen-held-before"
              options={[
                { value: 'no', label: 'No' },
                {
                  value: 'yes',
                  label: 'Yes',
                  hint: 'You’ll need your old licence number',
                },
              ]}
            />

            <Select
              label="Licensing authority"
              hint="The council for the area where you live"
              placeholder="Choose a council"
              options={[
                { value: 'westbridge', label: 'Westbridge Council' },
                { value: 'eastmoor', label: 'Eastmoor District Council' },
                { value: 'northvale', label: 'Northvale City Council' },
              ]}
            />

            <CheckboxGroup
              legend="Which qualifications do you have?"
              hint="Select all that apply"
              name="specimen-qualifications"
              options={[
                { value: 'level2', label: 'Level 2 Award for Personal Licence Holders' },
                { value: 'scottish', label: 'Scottish Certificate for Personal Licence Holders' },
                { value: 'other', label: 'Another accredited qualification' },
              ]}
            />

            <Textarea
              label="Anything else we should know?"
              hint="Don’t include personal or financial details"
            />

            <Switch label="Email me updates about this application" defaultChecked />

            <Stack direction="row" gap={3}>
              <Button type="submit">Continue</Button>
              <Button variant="tertiary">Save and come back later</Button>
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

/** Long-form content on the content type scale, with a callout, related cards and a footer. */
export const Article: Story = {
  render: () => (
    <div className="specimen-article" data-type-scale="content">
      <main className="specimen-article__main">
        <nav aria-label="Breadcrumbs">
          <ol className="specimen-article__breadcrumbs">
            <li>
              <Link href="#home">Home</Link>
            </li>
            <li>
              <Link href="#licensing">Licensing</Link>
            </li>
          </ol>
        </nav>

        <Stack gap={4}>
          <h1>Running a temporary event</h1>
          <p className="specimen-article__lede">
            You need a temporary event notice to sell alcohol, serve hot food late at night or put
            on entertainment at a one-off event.
          </p>
          <p className="specimen-muted">Updated 3 December 2026</p>
        </Stack>

        <h2>Who can apply</h2>
        <p>
          Anyone aged 18 or over can give a temporary event notice. You don’t need a personal
          licence, but holders can give more notices each year. Read the{' '}
          <Link href="#guidance">full guidance on events</Link> before you start.
        </p>
        <ul>
          <li>up to 499 people at any one time, including staff</li>
          <li>no longer than 168 hours, or 7 days</li>
          <li>at least 10 working days’ notice to the council</li>
        </ul>

        <Alert variant="info" title="Late notices">
          You can give a late notice up to 5 working days before the event, but police or
          environmental health can block it with no right of appeal.
        </Alert>

        <h2>How to apply</h2>
        <p>
          Apply online. It costs £21. You’ll get a reference number straight away and a decision
          within 3 working days.
        </p>
        <h3>What you’ll need</h3>
        <p>
          The address of the venue, the dates and times of the event, and the maximum number of
          people you expect.
        </p>
        <div>
          <Button size="lg">Start now</Button>
        </div>

        <section aria-labelledby="related-heading">
          <Stack gap={4}>
            <h2 id="related-heading">Related</h2>
            <ul className="specimen-grid">
              <Card as="li" title="Premises licences" headingLevel={3} href="#premises">
                <p>For venues that sell alcohol regularly.</p>
              </Card>
              <Card as="li" title="Personal licences" headingLevel={3} href="#personal">
                <p>For people who authorise alcohol sales.</p>
              </Card>
            </ul>
          </Stack>
        </section>
      </main>

      <footer className="specimen-article__footer" data-surface="inverse">
        <div className="specimen-article__footer-inner">
          <Link href="#accessibility" variant="subtle">
            Accessibility
          </Link>
          <Link href="#privacy" variant="subtle">
            Privacy
          </Link>
          <Link href="#contact" variant="subtle">
            Contact us
          </Link>
        </div>
      </footer>
    </div>
  ),
};
