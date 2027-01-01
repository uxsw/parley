import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Button,
  Container,
  Dialog,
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
  id: number;
  title: string;
  askedBy: string;
  department: string;
  /** Local time, such as 2027-01-14T10:52. */
  askedAt: string;
  urgency: Urgency;
  assignee?: string;
  status: Status;
  /** Where it goes back to if it's reopened. */
  closedFrom?: Status;
}

interface Message {
  id: number;
  title: string;
  body: string;
  /** The requests as they were, so the change can be undone. */
  before?: HelpRequest[];
  /** Set when the button that was pressed has gone, so focus needs somewhere to go. */
  takesFocus: boolean;
}

interface Task {
  kind: 'assign' | 'urgency';
  request: HelpRequest;
}

// The made-up data is from one Thursday morning, so its "today" is fixed too.
const TODAY = '2027-01-14';
const YESTERDAY = '2027-01-13';

const AVERAGE_FIRST_REPLY = '42 min';

const TEAM = ['Amara Okafor', 'Ben Whitlock', 'Callum Reid', 'Mei Tanaka', 'Sofia Marques'];
const NO_ONE = 'no-one';

const URGENCY_ORDER: Record<Urgency, number> = { Urgent: 0, Normal: 1, Low: 2 };

const URGENCY_OPTIONS = [
  { value: 'Low', label: 'Low', hint: 'It can wait until next week' },
  { value: 'Normal', label: 'Normal', hint: 'It slows someone down, but they can still work' },
  { value: 'Urgent', label: 'Urgent', hint: 'Someone can’t work, or it affects a whole team' },
];

const INITIAL_REQUESTS: HelpRequest[] = [
  { id: 1, title: 'Card machine at front desk won’t connect', askedBy: 'Grace Adeyemi', department: 'Reception', askedAt: '2027-01-14T10:52', urgency: 'Urgent', status: 'open' },
  { id: 2, title: 'Locked out after changing my password', askedBy: 'Tom Hargreaves', department: 'Sales', askedAt: '2027-01-14T10:31', urgency: 'Urgent', assignee: 'Mei Tanaka', status: 'open' },
  { id: 3, title: 'Shared payroll folder is missing', askedBy: 'Priya Shah', department: 'Finance', askedAt: '2027-01-14T09:47', urgency: 'Urgent', assignee: 'Ben Whitlock', status: 'open' },
  { id: 4, title: 'Laptop battery runs out in an hour', askedBy: 'Daniel Osei', department: 'Operations', askedAt: '2027-01-14T09:15', urgency: 'Normal', status: 'open' },
  { id: 5, title: 'No sound in video calls', askedBy: 'Hannah Lindqvist', department: 'Marketing', askedAt: '2027-01-14T08:58', urgency: 'Normal', assignee: 'Callum Reid', status: 'open' },
  { id: 6, title: 'Set up accounts for two people starting on Monday', askedBy: 'Ruth Campbell', department: 'People', askedAt: '2027-01-13T16:20', urgency: 'Normal', assignee: 'Sofia Marques', status: 'open' },
  { id: 7, title: 'Printer on floor 2 prints blank pages', askedBy: 'Owen Price', department: 'Legal', askedAt: '2027-01-13T14:05', urgency: 'Normal', status: 'open' },
  { id: 8, title: 'Second screen for my desk', askedBy: 'Leila Haddad', department: 'Design', askedAt: '2027-01-13T11:36', urgency: 'Low', assignee: 'Callum Reid', status: 'open' },
  { id: 9, title: 'Change my surname on my email address', askedBy: 'Katie Morgan', department: 'Customer support', askedAt: '2027-01-12T15:42', urgency: 'Low', status: 'open' },

  { id: 10, title: 'Access to the sales dashboard', askedBy: 'Yusuf Demir', department: 'Sales', askedAt: '2027-01-13T10:10', urgency: 'Normal', assignee: 'Amara Okafor', status: 'waiting' },
  { id: 11, title: 'Cracked phone screen', askedBy: 'Megan Foster', department: 'Operations', askedAt: '2027-01-12T13:28', urgency: 'Normal', assignee: 'Ben Whitlock', status: 'waiting' },
  { id: 12, title: 'Wi-Fi drops in the Mersey meeting room', askedBy: 'Arjun Nair', department: 'Product', askedAt: '2027-01-11T14:50', urgency: 'Normal', assignee: 'Mei Tanaka', status: 'waiting' },
  { id: 13, title: 'Licence for diagram software', askedBy: 'Elena Petrova', department: 'Engineering', askedAt: '2027-01-08T11:04', urgency: 'Low', assignee: 'Sofia Marques', status: 'waiting' },

  { id: 14, title: 'Can’t open the supplier contract', askedBy: 'Owen Price', department: 'Legal', askedAt: '2027-01-14T08:40', urgency: 'Urgent', assignee: 'Amara Okafor', status: 'closed', closedFrom: 'open' },
  { id: 15, title: 'VPN won’t connect from home', askedBy: 'Isla Robertson', department: 'Finance', askedAt: '2027-01-13T09:02', urgency: 'Urgent', assignee: 'Mei Tanaka', status: 'closed', closedFrom: 'open' },
  { id: 16, title: 'Calendar shows the wrong time zone', askedBy: 'Marco Bianchi', department: 'Sales', askedAt: '2027-01-13T08:45', urgency: 'Low', assignee: 'Callum Reid', status: 'closed', closedFrom: 'open' },
  { id: 17, title: 'Add me to the warehouse mailing list', askedBy: 'Jess Turner', department: 'Operations', askedAt: '2027-01-12T16:11', urgency: 'Low', assignee: 'Sofia Marques', status: 'closed', closedFrom: 'open' },
  { id: 18, title: 'Suspicious email asking for bank details', askedBy: 'Priya Shah', department: 'Finance', askedAt: '2027-01-12T11:19', urgency: 'Urgent', assignee: 'Amara Okafor', status: 'closed', closedFrom: 'open' },
  { id: 19, title: 'Keyboard keys are sticking', askedBy: 'Noah Bennett', department: 'Engineering', askedAt: '2027-01-12T09:33', urgency: 'Low', assignee: 'Ben Whitlock', status: 'closed', closedFrom: 'open' },
  { id: 20, title: 'Projector in the boardroom won’t turn on', askedBy: 'Grace Adeyemi', department: 'Reception', askedAt: '2027-01-12T08:50', urgency: 'Urgent', assignee: 'Callum Reid', status: 'closed', closedFrom: 'open' },
  { id: 21, title: 'Set up a new phone', askedBy: 'Leila Haddad', department: 'Design', askedAt: '2027-01-11T15:25', urgency: 'Normal', assignee: 'Ben Whitlock', status: 'closed', closedFrom: 'open' },
  { id: 22, title: 'Spreadsheet crashes when I filter it', askedBy: 'Samuel Wright', department: 'Finance', askedAt: '2027-01-11T12:07', urgency: 'Normal', assignee: 'Mei Tanaka', status: 'closed', closedFrom: 'open' },
  { id: 23, title: 'Remove access for someone who has left', askedBy: 'Ruth Campbell', department: 'People', askedAt: '2027-01-11T09:20', urgency: 'Normal', assignee: 'Sofia Marques', status: 'closed', closedFrom: 'open' },
  { id: 24, title: 'Laptop is very slow to start', askedBy: 'Hannah Lindqvist', department: 'Marketing', askedAt: '2027-01-08T15:48', urgency: 'Normal', assignee: 'Callum Reid', status: 'closed', closedFrom: 'open' },
  { id: 25, title: 'Recover a deleted presentation', askedBy: 'Arjun Nair', department: 'Product', askedAt: '2027-01-08T13:16', urgency: 'Normal', assignee: 'Amara Okafor', status: 'closed', closedFrom: 'open' },
];

const TABS: { status: Status; label: string; order: string; empty: string }[] = [
  {
    status: 'open',
    label: 'Open',
    order: 'Urgent first, then newest.',
    empty: 'No open requests. New ones will appear here.',
  },
  {
    status: 'waiting',
    label: 'Waiting',
    order: 'On hold until a reply, a part or an approval arrives. Urgent first, then newest.',
    empty: 'Nothing is waiting. Requests on hold for a reply, a part or an approval appear here.',
  },
  {
    status: 'closed',
    label: 'Closed',
    order: 'Closed this week. Newest first.',
    empty: 'Nothing closed yet this week. Requests appear here when you close them.',
  },
];

function askedWhen(askedAt: string) {
  const [day, time] = askedAt.split('T');
  if (day === TODAY) return `today at ${time}`;
  if (day === YESTERDAY) return `yesterday at ${time}`;
  const date = new Date(askedAt).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  return `${date} at ${time}`;
}

function inOrder(requests: HelpRequest[], status: Status) {
  return requests
    .filter((request) => request.status === status)
    .sort((a, b) => {
      const byUrgency =
        status === 'closed' ? 0 : URGENCY_ORDER[a.urgency] - URGENCY_ORDER[b.urgency];
      return byUrgency || b.askedAt.localeCompare(a.askedAt);
    });
}

function openRequestsHint(count: number) {
  if (count === 0) return 'No open requests';
  return count === 1 ? '1 open request' : `${count} open requests`;
}

function Figure({ label, value, note }: { label: string; value: string | number; note: string }) {
  return (
    <div>
      <dt className="help-requests__detail">{label}</dt>
      <dd className="help-requests__figure">{value}</dd>
      <dd className="help-requests__detail">{note}</dd>
    </div>
  );
}

function UrgencyLabel({ urgency }: { urgency: Urgency }) {
  if (urgency !== 'Urgent') return urgency;
  return (
    <span className="help-requests__urgent">
      <Icon name="status-warning" size="sm" />
      Urgent
    </span>
  );
}

interface RequestTableProps {
  caption: string;
  requests: HelpRequest[];
  onTask: (kind: Task['kind'], request: HelpRequest) => void;
  onClose: (request: HelpRequest) => void;
  onReopen: (request: HelpRequest) => void;
}

function RequestTable({ caption, requests, onTask, onClose, onReopen }: RequestTableProps) {
  return (
    <Table caption={caption} hideCaption>
      <thead>
        <tr>
          <TableHeader>Request</TableHeader>
          <TableHeader>Urgency</TableHeader>
          <TableHeader>Working on it</TableHeader>
          <TableHeader>Actions</TableHeader>
        </tr>
      </thead>
      <tbody>
        {requests.map((request) => (
          <tr key={request.id}>
            <TableHeader scope="row">
              {request.title}
              <span className="help-requests__detail help-requests__asked">
                {request.askedBy} in {request.department},{' '}
                <time dateTime={request.askedAt}>{askedWhen(request.askedAt)}</time>
              </span>
            </TableHeader>
            <TableCell>
              <UrgencyLabel urgency={request.urgency} />
            </TableCell>
            <TableCell>{request.assignee ?? 'No one yet'}</TableCell>
            <TableCell>
              {request.status === 'closed' ? (
                <Button size="sm" variant="tertiary" onClick={() => onReopen(request)}>
                  Reopen<span className="pl-visually-hidden"> {request.title}</span>
                </Button>
              ) : (
                <Menu
                  size="sm"
                  align="end"
                  trigger={
                    <Button
                      variant="tertiary"
                      size="sm"
                      iconStart={<Icon name="more" />}
                      aria-label={`Actions for ${request.title}`}
                    />
                  }
                  items={[
                    {
                      label: request.assignee ? 'Assign to someone else' : 'Assign to someone',
                      onSelect: () => onTask('assign', request),
                    },
                    { label: 'Change urgency', onSelect: () => onTask('urgency', request) },
                    { label: 'Close request', onSelect: () => onClose(request) },
                  ]}
                />
              )}
            </TableCell>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default function Screen() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [delayDismissed, setDelayDismissed] = useState(false);
  const [message, setMessage] = useState<Message>();

  // The task stays after its dialog closes, so the words don't change as it fades out.
  const [task, setTask] = useState<Task>();
  const [taskOpen, setTaskOpen] = useState(false);
  const [choice, setChoice] = useState('');
  const [error, setError] = useState<string>();

  const headingRef = useRef<HTMLHeadingElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const firstRadioRef = useRef<HTMLInputElement>(null);
  const nextMessageId = useRef(1);

  useEffect(() => {
    if (message?.takesFocus) messageRef.current?.focus({ preventScroll: true });
  }, [message]);

  const open = requests.filter((request) => request.status === 'open');
  const closed = requests.filter((request) => request.status === 'closed');
  const urgentCount = open.filter((request) => request.urgency === 'Urgent').length;
  const unassignedCount = open.filter((request) => !request.assignee).length;

  function focusHeading() {
    headingRef.current?.focus({ preventScroll: true });
  }

  function say(next: Omit<Message, 'id'>) {
    setMessage({ ...next, id: nextMessageId.current++ });
  }

  function update(
    request: HelpRequest,
    changes: Partial<HelpRequest>,
    said: { title: string; body: string; takesFocus?: boolean },
  ) {
    setRequests(
      requests.map((other) => (other.id === request.id ? { ...other, ...changes } : other)),
    );
    say({ takesFocus: false, ...said, before: requests });
  }

  function closeRequest(request: HelpRequest) {
    update(
      request,
      { status: 'closed', closedFrom: request.status },
      {
        title: 'Request closed',
        body: `“${request.title}” is now in Closed.`,
        takesFocus: true,
      },
    );
  }

  function reopenRequest(request: HelpRequest) {
    const status = request.closedFrom ?? 'open';
    update(
      request,
      { status, closedFrom: undefined },
      {
        title: 'Request reopened',
        body: `“${request.title}” is back in ${status === 'waiting' ? 'Waiting' : 'Open'}.`,
        takesFocus: true,
      },
    );
  }

  function undo(before: HelpRequest[]) {
    setRequests(before);
    say({
      title: 'Change undone',
      body: 'The request is back to how it was.',
      takesFocus: true,
    });
  }

  function startTask(kind: Task['kind'], request: HelpRequest) {
    setTask({ kind, request });
    setChoice(kind === 'assign' ? (request.assignee ?? '') : request.urgency);
    setError(undefined);
    setTaskOpen(true);
  }

  function saveTask() {
    if (!task) return;
    const { kind, request } = task;

    if (!choice) {
      setError('Choose who will work on this request');
      firstRadioRef.current?.focus();
      return;
    }

    setTaskOpen(false);

    if (kind === 'urgency') {
      if (choice === request.urgency) return;
      update(
        request,
        { urgency: choice as Urgency },
        {
          title: `Urgency changed to ${choice}`,
          body: `“${request.title}” was ${request.urgency}.`,
        },
      );
      return;
    }

    if (choice === request.assignee) return;
    const assignee = choice === NO_ONE ? undefined : choice;
    update(
      request,
      { assignee },
      assignee
        ? { title: `Assigned to ${assignee}`, body: `They’re now working on “${request.title}”.` }
        : { title: 'No longer assigned', body: `No one is working on “${request.title}”.` },
    );
  }

  const assigning = task?.kind !== 'urgency';
  const assignOptions = [
    ...TEAM.map((name) => ({
      value: name,
      label: name,
      hint: openRequestsHint(open.filter((request) => request.assignee === name).length),
    })),
    ...(task?.request.assignee ? [{ value: NO_ONE, label: 'No one for now' }] : []),
  ];

  return (
    <Container as="main" className="help-requests">
      <Stack gap={6}>
        {!delayDismissed && (
          <Alert
            variant="warning"
            title="Email replies are delayed today"
            dismissLabel="Dismiss message about email delays"
            onDismiss={() => {
              setDelayDismissed(true);
              focusHeading();
            }}
          >
            People may not see your reply for a few hours. If a request is urgent, phone them.
          </Alert>
        )}

        <Stack gap={1}>
          <h1 ref={headingRef} tabIndex={-1}>
            Help requests
          </h1>
          <p className="help-requests__detail">Harbour IT help team</p>
        </Stack>

        <Stack as="section" gap={3} aria-labelledby="this-week">
          <h2 id="this-week">This week</h2>
          <Stack as="dl" direction="row" gap={8} align="start" className="help-requests__figures">
            <Figure
              label="Open requests"
              value={open.length}
              note={`${urgentCount} urgent, ${unassignedCount} not assigned`}
            />
            <Figure label="Requests closed" value={closed.length} note="Since Monday" />
            <Figure
              label="Average time to first reply"
              value={AVERAGE_FIRST_REPLY}
              note="Last week it was 50 min"
            />
          </Stack>
        </Stack>

        <Tabs
          label="Requests by status"
          items={TABS.map(({ status, label, order, empty }) => {
            const inTab = inOrder(requests, status);
            return {
              value: status,
              label,
              count: inTab.length,
              content:
                inTab.length === 0 ? (
                  <p>{empty}</p>
                ) : (
                  <Stack gap={3}>
                    <p className="help-requests__detail">{order}</p>
                    <RequestTable
                      caption={`${label} requests`}
                      requests={inTab}
                      onTask={startTask}
                      onClose={closeRequest}
                      onReopen={reopenRequest}
                    />
                  </Stack>
                ),
            };
          })}
        />

        {message && (
          <div className="help-requests__message">
            <Alert
              key={message.id}
              ref={messageRef}
              tabIndex={-1}
              variant="success"
              title={message.title}
              live={message.takesFocus ? undefined : 'polite'}
              action={
                message.before && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => message.before && undo(message.before)}
                  >
                    Undo
                  </Button>
                )
              }
              onDismiss={() => {
                setMessage(undefined);
                focusHeading();
              }}
            >
              {message.body}
            </Alert>
          </div>
        )}
      </Stack>

      <Dialog
        open={taskOpen}
        onClose={() => setTaskOpen(false)}
        title={assigning ? 'Assign request' : 'Change urgency'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setTaskOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="request-task">
              {assigning ? 'Assign request' : 'Save urgency'}
            </Button>
          </>
        }
      >
        <Stack
          as="form"
          id="request-task"
          gap={4}
          onSubmit={(event) => {
            event.preventDefault();
            saveTask();
          }}
        >
          <p>{task?.request.title}</p>
          <RadioGroup
            key={task?.kind}
            ref={firstRadioRef}
            legend={assigning ? 'Who should work on it?' : 'How urgent is it?'}
            name={assigning ? 'assignee' : 'urgency'}
            options={assigning ? assignOptions : URGENCY_OPTIONS}
            value={choice}
            error={error}
            onValueChange={(value) => {
              setChoice(value);
              setError(undefined);
            }}
          />
        </Stack>
      </Dialog>
    </Container>
  );
}
