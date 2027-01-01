import { useEffect, useRef, useState } from 'react';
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
  Tabs,
} from 'parley';
import './Screen.css';

type Status = 'open' | 'waiting' | 'closed';
type Urgency = 'Low' | 'Normal' | 'Urgent';

interface HelpRequest {
  id: string;
  title: string;
  askedBy: string;
  team: string;
  minutesAgo: number;
  urgency: Urgency;
  /** Who is working on it, or null when no one is yet. */
  assignee: string | null;
  status: Status;
}

interface Task {
  kind: 'assign' | 'urgency';
  request: HelpRequest;
}

interface Notice {
  key: number;
  title: string;
  request: HelpRequest;
  /** The requests as they were, so the change can be undone. */
  before?: HelpRequest[];
}

const HOUR = 60;
const DAY = 24 * HOUR;

const AVERAGE_FIRST_REPLY = '38 minutes';

const URGENCIES: Urgency[] = ['Low', 'Normal', 'Urgent'];

const HELP_TEAM = [
  'Aisha Rahman',
  'Callum Reid',
  'Daniel Okafor',
  'Mei Tanaka',
  'Priya Nair',
  'Sofia Lindqvist',
];

const INITIAL_REQUESTS: HelpRequest[] = [
  { id: '4821', title: 'Card reader at the front desk won’t connect', askedBy: 'Joanne Pike', team: 'Reception', minutesAgo: 18, urgency: 'Urgent', assignee: null, status: 'open' },
  { id: '4817', title: 'Locked out of payroll before today’s pay run', askedBy: 'Tomás Herrera', team: 'Finance', minutesAgo: 52, urgency: 'Urgent', assignee: 'Priya Nair', status: 'open' },
  { id: '4819', title: 'Shared calendar shows meetings an hour late', askedBy: 'Beth Lawson', team: 'Operations', minutesAgo: 35, urgency: 'Normal', assignee: null, status: 'open' },
  { id: '4812', title: 'VPN drops every few minutes when working from home', askedBy: 'Ravi Menon', team: 'Legal', minutesAgo: 3 * HOUR, urgency: 'Normal', assignee: 'Daniel Okafor', status: 'open' },
  { id: '4809', title: 'New starter needs a laptop and accounts for Monday', askedBy: 'Helen Abbott', team: 'People', minutesAgo: 5 * HOUR, urgency: 'Normal', assignee: 'Mei Tanaka', status: 'open' },
  { id: '4798', title: 'Second-floor printer prints blank pages', askedBy: 'Marcus Doyle', team: 'Marketing', minutesAgo: DAY, urgency: 'Normal', assignee: 'Callum Reid', status: 'open' },
  { id: '4803', title: 'Request for a second monitor', askedBy: 'Ines Moreau', team: 'Design', minutesAgo: 22 * HOUR, urgency: 'Low', assignee: null, status: 'open' },
  { id: '4786', title: 'Change my surname on email and the staff directory', askedBy: 'Laura Whitfield', team: 'Sales', minutesAgo: 2 * DAY, urgency: 'Low', assignee: 'Aisha Rahman', status: 'open' },

  { id: '4806', title: 'Laptop won’t charge with either cable', askedBy: 'Owen Gallagher', team: 'Sales', minutesAgo: 7 * HOUR, urgency: 'Urgent', assignee: 'Callum Reid', status: 'waiting' },
  { id: '4779', title: 'Access to the supplier contracts folder', askedBy: 'Nadia Haddad', team: 'Procurement', minutesAgo: 2 * DAY, urgency: 'Normal', assignee: 'Aisha Rahman', status: 'waiting' },
  { id: '4791', title: 'Headset microphone is too quiet on calls', askedBy: 'Peter Novak', team: 'Customer support', minutesAgo: DAY, urgency: 'Low', assignee: 'Sofia Lindqvist', status: 'waiting' },

  { id: '4814', title: 'Wi-Fi down in the third-floor meeting rooms', askedBy: 'Grace Adeyemi', team: 'Facilities', minutesAgo: 2 * HOUR, urgency: 'Urgent', assignee: 'Daniel Okafor', status: 'closed' },
  { id: '4808', title: 'Reset two-step sign-in after changing phone', askedBy: 'Yusuf Demir', team: 'Engineering', minutesAgo: 6 * HOUR, urgency: 'Normal', assignee: 'Priya Nair', status: 'closed' },
  { id: '4801', title: 'Spreadsheet opens as read-only', askedBy: 'Chloe Barnes', team: 'Finance', minutesAgo: 23 * HOUR, urgency: 'Normal', assignee: 'Sofia Lindqvist', status: 'closed' },
  { id: '4794', title: 'Suspicious email asking for bank details', askedBy: 'Martin Kowalski', team: 'Finance', minutesAgo: DAY, urgency: 'Urgent', assignee: 'Priya Nair', status: 'closed' },
  { id: '4788', title: 'Add Sam Ortiz to the product mailing list', askedBy: 'Fiona Clarke', team: 'Product', minutesAgo: 2 * DAY, urgency: 'Low', assignee: 'Aisha Rahman', status: 'closed' },
  { id: '4782', title: 'Projector in the boardroom has no sound', askedBy: 'Edward Lim', team: 'Leadership', minutesAgo: 2 * DAY, urgency: 'Normal', assignee: 'Callum Reid', status: 'closed' },
  { id: '4775', title: 'Design software licence has expired', askedBy: 'Ines Moreau', team: 'Design', minutesAgo: 3 * DAY, urgency: 'Normal', assignee: 'Mei Tanaka', status: 'closed' },
];

const TABS: { status: Status; label: string; empty: string }[] = [
  { status: 'open', label: 'Open', empty: 'No open requests. New ones will appear here.' },
  {
    status: 'waiting',
    label: 'Waiting',
    empty: 'Nothing is waiting. Requests on hold for a reply or a part will appear here.',
  },
  {
    status: 'closed',
    label: 'Closed',
    empty: 'Nothing has been closed this week. Requests will appear here once they’re closed.',
  },
];

function timeAgo(minutes: number) {
  const say = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'} ago`;
  if (minutes < HOUR) return say(minutes, 'minute');
  if (minutes < DAY) return say(Math.floor(minutes / HOUR), 'hour');
  return say(Math.floor(minutes / DAY), 'day');
}

/** Most urgent first, then whoever has waited longest. Closed requests are newest first. */
function requestsIn(requests: HelpRequest[], status: Status) {
  return requests
    .filter((request) => request.status === status)
    .sort((a, b) =>
      status === 'closed'
        ? a.minutesAgo - b.minutesAgo
        : URGENCIES.indexOf(b.urgency) - URGENCIES.indexOf(a.urgency) ||
          b.minutesAgo - a.minutesAgo,
    );
}

const rowId = (id: string) => `request-${id}`;

interface RequestRowProps {
  request: HelpRequest;
  onTask: (kind: Task['kind']) => void;
  onClose: () => void;
  onReopen: () => void;
}

function RequestRow({ request, onTask, onClose, onReopen }: RequestRowProps) {
  const closed = request.status === 'closed';

  return (
    <li id={rowId(request.id)} className="help-requests__row">
      <Stack gap={1}>
        <h3 className="help-requests__title">{request.title}</h3>
        <p className="help-requests__subtle">
          {request.askedBy} in {request.team} asked {timeAgo(request.minutesAgo)}
        </p>
      </Stack>

      <dl className="help-requests__facts">
        <div>
          <dt className="help-requests__subtle">Urgency</dt>
          <dd>
            {request.urgency === 'Urgent' ? (
              <span className="help-requests__urgent">
                <Icon name="status-warning" size="sm" />
                Urgent
              </span>
            ) : (
              request.urgency
            )}
          </dd>
        </div>
        <div>
          <dt className="help-requests__subtle">{closed ? 'Worked on by' : 'Working on it'}</dt>
          <dd>{request.assignee ?? (closed ? 'No one' : 'No one yet')}</dd>
        </div>
      </dl>

      <div className="help-requests__actions">
        {closed ? (
          <Button variant="tertiary" onClick={onReopen}>
            Reopen<span className="pl-visually-hidden"> {request.title}</span>
          </Button>
        ) : (
          <Menu
            align="end"
            trigger={
              <Button variant="tertiary" iconEnd={<Icon name="chevron-down" />}>
                Actions<span className="pl-visually-hidden"> for {request.title}</span>
              </Button>
            }
            items={[
              {
                label: request.assignee ? 'Assign to someone else' : 'Assign to someone',
                onSelect: () => onTask('assign'),
              },
              { label: 'Change urgency', onSelect: () => onTask('urgency') },
              { label: 'Close request', onSelect: onClose },
            ]}
          />
        )}
      </div>
    </li>
  );
}

export default function Screen() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [tab, setTab] = useState<Status>('open');
  const [showEmailDelay, setShowEmailDelay] = useState(true);
  const [notice, setNotice] = useState<Notice | null>(null);

  // The task stays set while the dialog closes, so its words don't vanish during the fade.
  const [task, setTask] = useState<Task | null>(null);
  const [taskOpen, setTaskOpen] = useState(false);
  const [choice, setChoice] = useState('');
  const [error, setError] = useState<string>();

  const pageHeading = useRef<HTMLHeadingElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const firstRadio = useRef<HTMLInputElement>(null);
  const noticeKey = useRef(0);
  const focusAfterRender = useRef<string | null>(null);

  // When the control someone pressed goes away, move focus to a request's button, or to the list's heading.
  function focusRequest(id: string) {
    const button = document.getElementById(rowId(id))?.querySelector('button');
    (button ?? listHeading.current)?.focus();
  }

  useEffect(() => {
    if (focusAfterRender.current === null) return;
    focusRequest(focusAfterRender.current);
    focusAfterRender.current = null;
  });

  const count = (status: Status) => requests.filter((request) => request.status === status).length;

  function say(title: string, request: HelpRequest, before?: HelpRequest[]) {
    noticeKey.current += 1;
    setNotice({ key: noticeKey.current, title, request, before });
  }

  function change(request: HelpRequest, changes: Partial<HelpRequest>, title: string) {
    setRequests(requests.map((item) => (item.id === request.id ? { ...item, ...changes } : item)));
    say(title, request, requests);
  }

  function move(request: HelpRequest, status: Status, title: string) {
    const list = requestsIn(requests, request.status);
    const index = list.findIndex((item) => item.id === request.id);
    focusAfterRender.current = (list[index + 1] ?? list[index - 1])?.id ?? '';
    change(request, { status }, title);
  }

  function undo({ request, before }: Notice) {
    if (!before) return;
    setRequests(before);
    setTab(request.status);
    focusAfterRender.current = request.id;
    say('Change undone', request);
  }

  function openTask(kind: Task['kind'], request: HelpRequest) {
    setTask({ kind, request });
    setChoice(kind === 'assign' ? (request.assignee ?? '') : request.urgency);
    setError(undefined);
    setTaskOpen(true);
  }

  function saveTask() {
    if (!task) return;
    if (!choice) {
      setError('Choose who should work on it');
      firstRadio.current?.focus();
      return;
    }
    if (task.kind === 'assign') {
      change(task.request, { assignee: choice }, `Assigned to ${choice}`);
    } else {
      change(task.request, { urgency: choice as Urgency }, `Urgency set to ${choice}`);
    }
    setTaskOpen(false);
  }

  const assigning = task?.kind === 'assign';

  const teamOptions = HELP_TEAM.map((name) => {
    const open = requests.filter((item) => item.assignee === name && item.status === 'open').length;
    return {
      value: name,
      label: name,
      hint: open === 0 ? 'No open requests' : `${open} open request${open === 1 ? '' : 's'}`,
    };
  });

  return (
    <Container as="main" className="help-requests">
      <Stack gap={8}>
        {showEmailDelay && (
          <Alert
            variant="warning"
            title="Email replies are delayed today"
            dismissLabel="Dismiss email delay message"
            onDismiss={() => {
              setShowEmailDelay(false);
              pageHeading.current?.focus();
            }}
          >
            If a request is urgent, phone the person who asked.
          </Alert>
        )}

        <h1 ref={pageHeading} tabIndex={-1}>
          Help requests
        </h1>

        <Stack as="section" gap={4} className="help-requests__section" aria-labelledby="this-week">
          <h2 id="this-week">This week</h2>
          <Grid as="dl" min="sm" gap="sm" className="help-requests__figures">
            <div className="help-requests__figure">
              <dt className="help-requests__subtle">Open requests</dt>
              <dd className="help-requests__number">{count('open')}</dd>
            </div>
            <div className="help-requests__figure">
              <dt className="help-requests__subtle">Requests closed</dt>
              <dd className="help-requests__number">{count('closed')}</dd>
            </div>
            <div className="help-requests__figure">
              <dt className="help-requests__subtle">Average time to first reply</dt>
              <dd className="help-requests__number">{AVERAGE_FIRST_REPLY}</dd>
            </div>
          </Grid>
        </Stack>

        <Stack as="section" gap={4} className="help-requests__section" aria-labelledby="requests">
          <h2 id="requests" ref={listHeading} tabIndex={-1}>
            Requests
          </h2>
          <Tabs
            label="Requests by status"
            value={tab}
            onValueChange={(value) => setTab(value as Status)}
            items={TABS.map(({ status, label, empty }) => {
              const list = requestsIn(requests, status);
              return {
                value: status,
                label,
                count: list.length,
                content:
                  list.length === 0 ? (
                    <p>{empty}</p>
                  ) : (
                    <ul role="list" className="help-requests__list">
                      {list.map((request) => (
                        <RequestRow
                          key={request.id}
                          request={request}
                          onTask={(kind) => openTask(kind, request)}
                          onClose={() => move(request, 'closed', 'Request closed')}
                          onReopen={() => move(request, 'open', 'Request reopened')}
                        />
                      ))}
                    </ul>
                  ),
              };
            })}
          />
        </Stack>

        {notice && (
          <div className="help-requests__notice">
            <Alert
              key={notice.key}
              variant="success"
              live="polite"
              title={notice.title}
              action={
                notice.before && (
                  <Button variant="secondary" size="sm" onClick={() => undo(notice)}>
                    Undo
                  </Button>
                )
              }
              onDismiss={() => {
                setNotice(null);
                focusRequest(notice.request.id);
              }}
            >
              {notice.request.title}
            </Alert>
          </div>
        )}
      </Stack>

      <Dialog
        size="sm"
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
          onSubmit={(event) => {
            event.preventDefault();
            saveTask();
          }}
        >
          <p>{task?.request.title}</p>
          <RadioGroup
            ref={firstRadio}
            name="request-choice"
            legend={assigning ? 'Who should work on it?' : 'How urgent is it?'}
            options={
              assigning
                ? teamOptions
                : URGENCIES.map((urgency) => ({ value: urgency, label: urgency }))
            }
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
