import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Alert,
  Button,
  Container,
  Dialog,
  Grid,
  Icon,
  Menu,
  RadioGroup,
  Stack,
  Table,
  TableCell,
  TableHeader,
  Tabs,
} from 'parley';
import './Screen.css';

type Status = 'open' | 'waiting' | 'closed';
type Urgency = 'Low' | 'Normal' | 'Urgent';

interface HelpRequest {
  id: string;
  title: string;
  askedBy: string;
  department: string;
  minutesAgo: number;
  urgency: Urgency;
  status: Status;
  assignee: string | null;
}

interface Feedback {
  title: string;
  detail: string;
  /** The request as it was before it was closed, so closing can be undone. */
  undo?: HelpRequest;
}

interface Task {
  kind: 'assign' | 'urgency';
  request: HelpRequest;
}

const HOUR = 60;
const DAY = 24 * HOUR;

const AVERAGE_FIRST_REPLY = '38 minutes';

const TEAM = ['Amara Okafor', 'Ben Whitlock', 'Chloe Tran', 'Dev Malhotra', 'Marta Nowak'];

const URGENCIES: { value: Urgency; hint: string }[] = [
  { value: 'Low', hint: 'It can wait a few days' },
  { value: 'Normal', hint: 'It slows someone down' },
  { value: 'Urgent', hint: 'Someone can’t work until it’s fixed' },
];

const VIEWS: { status: Status; label: string; caption: string; empty: string }[] = [
  {
    status: 'open',
    label: 'Open',
    caption: 'Open requests, newest first',
    empty: 'There are no open requests. New ones will appear here.',
  },
  {
    status: 'waiting',
    label: 'Waiting',
    caption: 'Waiting for a reply or a part, newest first',
    empty: 'Nothing is waiting. Requests appear here while the team waits for a reply or a part.',
  },
  {
    status: 'closed',
    label: 'Closed',
    caption: 'Closed this week, newest first',
    empty: 'Nothing has been closed this week. Requests appear here once they’re closed.',
  },
];

const REQUESTS: HelpRequest[] = [
  { id: 'r1', title: 'Laptop won’t start after last night’s update', askedBy: 'Priya Raman', department: 'Finance', minutesAgo: 12, urgency: 'Urgent', status: 'open', assignee: null },
  { id: 'r2', title: 'Locked out of the payroll system', askedBy: 'Tom Hadley', department: 'People', minutesAgo: 34, urgency: 'Urgent', status: 'open', assignee: 'Ben Whitlock' },
  { id: 'r3', title: 'New starter can’t see the team calendar', askedBy: 'Grace Lindqvist', department: 'Marketing', minutesAgo: 71, urgency: 'Normal', status: 'open', assignee: null },
  { id: 'r4', title: 'Camera not working in meeting room 3', askedBy: 'Samuel Osei', department: 'Sales', minutesAgo: 2 * HOUR, urgency: 'Normal', status: 'open', assignee: 'Dev Malhotra' },
  { id: 'r5', title: 'Second screen flickers', askedBy: 'Hannah Price', department: 'Legal', minutesAgo: 3 * HOUR, urgency: 'Low', status: 'open', assignee: 'Chloe Tran' },
  { id: 'r6', title: 'Access to the supplier contracts folder', askedBy: 'Luca Moretti', department: 'Purchasing', minutesAgo: 5 * HOUR, urgency: 'Normal', status: 'open', assignee: null },
  { id: 'r7', title: 'VPN drops every few minutes at home', askedBy: 'Aisha Rahman', department: 'Customer support', minutesAgo: DAY, urgency: 'Normal', status: 'open', assignee: 'Ben Whitlock' },
  { id: 'r8', title: 'Second-floor printer jams on double-sided pages', askedBy: 'Owen Gallagher', department: 'Operations', minutesAgo: DAY + 4 * HOUR, urgency: 'Low', status: 'open', assignee: 'Marta Nowak' },
  { id: 'r9', title: 'Move my work number to a new phone', askedBy: 'Ines Duarte', department: 'Sales', minutesAgo: 2 * DAY, urgency: 'Normal', status: 'open', assignee: 'Amara Okafor' },

  { id: 'r10', title: 'Laptop battery lasts under an hour', askedBy: 'Callum Reid', department: 'Operations', minutesAgo: 6 * HOUR, urgency: 'Normal', status: 'waiting', assignee: 'Chloe Tran' },
  { id: 'r11', title: 'Design software licences for two contractors', askedBy: 'Yuki Tanaka', department: 'Marketing', minutesAgo: DAY + 2 * HOUR, urgency: 'Normal', status: 'waiting', assignee: 'Amara Okafor' },
  { id: 'r12', title: 'Card reader at reception not responding', askedBy: 'Ruth Adeyemi', department: 'Facilities', minutesAgo: 2 * DAY, urgency: 'Urgent', status: 'waiting', assignee: 'Dev Malhotra' },
  { id: 'r13', title: 'Headset for a hearing aid user', askedBy: 'Martin Shaw', department: 'Customer support', minutesAgo: 3 * DAY, urgency: 'Normal', status: 'waiting', assignee: 'Marta Nowak' },
  { id: 'r14', title: 'Recover a spreadsheet deleted last month', askedBy: 'Elena Petrova', department: 'Finance', minutesAgo: 4 * DAY, urgency: 'Low', status: 'waiting', assignee: 'Ben Whitlock' },

  { id: 'r15', title: 'Can’t join video calls', askedBy: 'Nadia Hussain', department: 'Legal', minutesAgo: 4 * HOUR, urgency: 'Urgent', status: 'closed', assignee: 'Dev Malhotra' },
  { id: 'r16', title: 'Reset two-step sign-in after losing phone', askedBy: 'Jack Brennan', department: 'Sales', minutesAgo: 7 * HOUR, urgency: 'Urgent', status: 'closed', assignee: 'Amara Okafor' },
  { id: 'r17', title: 'Suspicious email about an unpaid invoice', askedBy: 'Sofia Alvarez', department: 'Finance', minutesAgo: 8 * HOUR, urgency: 'Urgent', status: 'closed', assignee: 'Ben Whitlock' },
  { id: 'r18', title: 'Add a shared inbox for events', askedBy: 'Grace Lindqvist', department: 'Marketing', minutesAgo: DAY, urgency: 'Normal', status: 'closed', assignee: 'Marta Nowak' },
  { id: 'r19', title: 'Keyboard has sticking keys', askedBy: 'Peter Lowe', department: 'Operations', minutesAgo: DAY + 3 * HOUR, urgency: 'Low', status: 'closed', assignee: 'Chloe Tran' },
  { id: 'r20', title: 'Wi-Fi slow in the east wing', askedBy: 'Ruth Adeyemi', department: 'Facilities', minutesAgo: 2 * DAY, urgency: 'Normal', status: 'closed', assignee: 'Dev Malhotra' },
  { id: 'r21', title: 'Laptop for a new starter', askedBy: 'Tom Hadley', department: 'People', minutesAgo: 2 * DAY + 5 * HOUR, urgency: 'Normal', status: 'closed', assignee: 'Chloe Tran' },
  { id: 'r22', title: 'Remove access for someone who has left', askedBy: 'Tom Hadley', department: 'People', minutesAgo: 3 * DAY, urgency: 'Urgent', status: 'closed', assignee: 'Amara Okafor' },
  { id: 'r23', title: 'Change the name on my account', askedBy: 'Robyn Ellis', department: 'Customer support', minutesAgo: 3 * DAY, urgency: 'Low', status: 'closed', assignee: 'Marta Nowak' },
  { id: 'r24', title: 'Spreadsheet too large to open', askedBy: 'Elena Petrova', department: 'Finance', minutesAgo: 4 * DAY, urgency: 'Normal', status: 'closed', assignee: 'Ben Whitlock' },
  { id: 'r25', title: 'Docking station doesn’t charge laptop', askedBy: 'Luca Moretti', department: 'Purchasing', minutesAgo: 4 * DAY, urgency: 'Normal', status: 'closed', assignee: 'Chloe Tran' },
];

const plural = (count: number, one: string) => `${count} ${one}${count === 1 ? '' : 's'}`;

function timeAgo(minutes: number) {
  if (minutes < HOUR) return `${plural(minutes, 'minute')} ago`;
  if (minutes < DAY) return `${plural(Math.floor(minutes / HOUR), 'hour')} ago`;
  return `${plural(Math.floor(minutes / DAY), 'day')} ago`;
}

const rowId = (id: string) => `help-request-${id}`;

function UrgencyLabel({ urgency }: { urgency: Urgency }) {
  if (urgency !== 'Urgent') return urgency;
  return (
    <span className="help-urgent">
      <Icon name="status-warning" size="sm" />
      Urgent
    </span>
  );
}

export default function Screen() {
  const [requests, setRequests] = useState(REQUESTS);
  const [view, setView] = useState<Status>('open');
  const [emailNotice, setEmailNotice] = useState(true);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  // The task stays set while the dialog fades out, so its words don't vanish first
  const [task, setTask] = useState<Task | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [choice, setChoice] = useState('');
  const [error, setError] = useState<string>();

  const pageHeading = useRef<HTMLHeadingElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const firstChoice = useRef<HTMLInputElement>(null);
  // The row to focus once the list has changed. null means the list's heading
  const focusNext = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    if (focusNext.current === undefined) return;
    const row = focusNext.current && document.getElementById(rowId(focusNext.current));
    focusNext.current = undefined;
    const button = row ? row.querySelector('button') : null;
    if (button) button.focus();
    else listHeading.current?.focus({ preventScroll: true });
  }, [requests]);

  const inView = (status: Status) =>
    requests
      .filter((request) => request.status === status)
      .sort((a, b) => a.minutesAgo - b.minutesAgo);

  const update = (id: string, changes: Partial<HelpRequest>) =>
    setRequests((all) =>
      all.map((request) => (request.id === id ? { ...request, ...changes } : request)),
    );

  /** Moves a request to another view, and focus to the row that takes its place. */
  const move = (request: HelpRequest, status: Status) => {
    const rows = inView(request.status);
    const index = rows.findIndex(({ id }) => id === request.id);
    focusNext.current = (rows[index + 1] ?? rows[index - 1])?.id ?? null;
    update(request.id, { status });
  };

  const close = (request: HelpRequest) => {
    move(request, 'closed');
    setFeedback({
      title: 'Request closed',
      detail: `“${request.title}” is now in Closed.`,
      undo: request,
    });
  };

  const reopen = (request: HelpRequest) => {
    move(request, 'open');
    setFeedback({ title: 'Request reopened', detail: `“${request.title}” is now in Open.` });
  };

  const undoClose = (request: HelpRequest) => {
    focusNext.current = request.id;
    update(request.id, { status: request.status });
    const label = VIEWS.find(({ status }) => status === request.status)?.label;
    setFeedback({ title: 'Request reopened', detail: `“${request.title}” is back in ${label}.` });
  };

  const openTask = (kind: Task['kind'], request: HelpRequest) => {
    setTask({ kind, request });
    setChoice((kind === 'assign' ? request.assignee : request.urgency) ?? '');
    setError(undefined);
    setDialogOpen(true);
  };

  const saveTask = (event: FormEvent) => {
    event.preventDefault();
    if (!task) return;
    const { kind, request } = task;

    if (!choice) {
      setError('Choose who will work on it');
      firstChoice.current?.focus();
      return;
    }

    if (kind === 'assign') {
      update(request.id, { assignee: choice });
      setFeedback({
        title: 'Request assigned',
        detail: `${choice} is now working on “${request.title}”.`,
      });
    } else {
      update(request.id, { urgency: choice as Urgency });
      setFeedback({
        title: 'Urgency changed',
        detail: `“${request.title}” is now marked as ${choice.toLowerCase()}.`,
      });
    }
    setDialogOpen(false);
  };

  const figures = [
    { label: 'Open requests', value: inView('open').length },
    { label: 'Requests closed', value: inView('closed').length },
    { label: 'Average time to first reply', value: AVERAGE_FIRST_REPLY },
  ];

  const openCount = (person: string) =>
    requests.filter(({ status, assignee }) => status === 'open' && assignee === person).length;

  const assigning = task?.kind === 'assign';

  return (
    <Container as="main" className="help-page">
      <Stack gap={8}>
        {emailNotice && (
          <Alert
            variant="warning"
            title="Email replies are delayed today"
            dismissLabel="Dismiss message about email delays"
            onDismiss={() => {
              setEmailNotice(false);
              pageHeading.current?.focus();
            }}
          >
            People may get the team’s replies later than usual. If it’s urgent, phone them.
          </Alert>
        )}

        <h1 ref={pageHeading} tabIndex={-1}>
          Help requests
        </h1>

        <Stack as="section" gap={4} aria-labelledby="help-week">
          <h2 id="help-week">This week</h2>
          <Grid as="dl" min="sm" gap="sm" className="help-figures">
            {figures.map(({ label, value }) => (
              <div key={label} className="help-figure">
                <dt className="help-figure__label">{label}</dt>
                <dd className="help-figure__value">{value}</dd>
              </div>
            ))}
          </Grid>
        </Stack>

        <Stack as="section" gap={4} aria-labelledby="help-list">
          <h2 id="help-list" ref={listHeading} tabIndex={-1}>
            Requests
          </h2>
          <Tabs
            label="Requests by status"
            value={view}
            onValueChange={(next) => setView(next as Status)}
            items={VIEWS.map(({ status, label, caption, empty }) => {
              const rows = inView(status);
              return {
                value: status,
                label,
                count: rows.length,
                content:
                  rows.length === 0 ? (
                    <p>{empty}</p>
                  ) : (
                    <Table caption={caption}>
                      <thead>
                        <tr>
                          <TableHeader>Request</TableHeader>
                          <TableHeader>Urgency</TableHeader>
                          <TableHeader>Assigned to</TableHeader>
                          <TableHeader>
                            <span className="pl-visually-hidden">Actions</span>
                          </TableHeader>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((request) => (
                          <tr key={request.id} id={rowId(request.id)}>
                            <TableHeader scope="row">
                              <Stack gap={1}>
                                <span>{request.title}</span>
                                <span className="help-asked">
                                  {request.askedBy}, {request.department},{' '}
                                  {timeAgo(request.minutesAgo)}
                                </span>
                              </Stack>
                            </TableHeader>
                            <TableCell>
                              <UrgencyLabel urgency={request.urgency} />
                            </TableCell>
                            <TableCell>{request.assignee ?? 'No one yet'}</TableCell>
                            <TableCell className="help-actions">
                              {status === 'closed' ? (
                                <Button
                                  variant="tertiary"
                                  size="sm"
                                  onClick={() => reopen(request)}
                                >
                                  Reopen
                                  <span className="pl-visually-hidden"> {request.title}</span>
                                </Button>
                              ) : (
                                <Menu
                                  size="sm"
                                  align="end"
                                  trigger={
                                    <Button
                                      variant="tertiary"
                                      size="sm"
                                      iconEnd={<Icon name="chevron-down" />}
                                    >
                                      Actions
                                      <span className="pl-visually-hidden">
                                        {' '}
                                        for {request.title}
                                      </span>
                                    </Button>
                                  }
                                  items={[
                                    {
                                      label: request.assignee ? 'Reassign' : 'Assign',
                                      onSelect: () => openTask('assign', request),
                                    },
                                    {
                                      label: 'Change urgency',
                                      onSelect: () => openTask('urgency', request),
                                    },
                                    { label: 'Close request', onSelect: () => close(request) },
                                  ]}
                                />
                              )}
                            </TableCell>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ),
              };
            })}
          />

          {feedback && (
            <div className="help-feedback">
              <Alert
                variant="success"
                title={feedback.title}
                live="polite"
                action={
                  feedback.undo && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => feedback.undo && undoClose(feedback.undo)}
                    >
                      Undo
                    </Button>
                  )
                }
                onDismiss={() => {
                  setFeedback(null);
                  listHeading.current?.focus({ preventScroll: true });
                }}
              >
                {feedback.detail}
              </Alert>
            </div>
          )}
        </Stack>
      </Stack>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        closeOnBackdrop={false}
        size="sm"
        title={assigning ? 'Assign request' : 'Change urgency'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="help-task">
              {assigning ? 'Assign request' : 'Save urgency'}
            </Button>
          </>
        }
      >
        <form id="help-task" noValidate onSubmit={saveTask}>
          <Stack gap={4}>
            <p>{task?.request.title}</p>
            <RadioGroup
              ref={firstChoice}
              legend={assigning ? 'Who will work on it?' : 'How urgent is it?'}
              name="help-choice"
              required
              value={choice}
              error={error}
              onValueChange={(value) => {
                setChoice(value);
                setError(undefined);
              }}
              options={
                assigning
                  ? TEAM.map((person) => ({
                      value: person,
                      label: person,
                      hint: plural(openCount(person), 'open request'),
                    }))
                  : URGENCIES.map(({ value, hint }) => ({ value, label: value, hint }))
              }
            />
          </Stack>
        </form>
      </Dialog>
    </Container>
  );
}
