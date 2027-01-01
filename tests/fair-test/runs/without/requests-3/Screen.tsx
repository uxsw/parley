import { useRef, useState, type KeyboardEvent } from 'react';
import './Screen.css';

type Status = 'Open' | 'Waiting' | 'Closed';
type Urgency = 'Low' | 'Normal' | 'Urgent';

type HelpRequest = {
  id: number;
  title: string;
  askedBy: string;
  department: string;
  askedAt: string;
  urgency: Urgency;
  assignee: string | null;
  status: Status;
  waitingFor?: string;
  closedAt?: string;
};

type Notice = {
  text: string;
  before?: HelpRequest;
};

const STATUSES: Status[] = ['Open', 'Waiting', 'Closed'];
const URGENCIES: Urgency[] = ['Urgent', 'Normal', 'Low'];
const TEAM = ['Callum Reid', 'Ewa Nowak', 'Hana Suzuki', 'Marcus Bell', 'Priya Nair'];

// The sample data is set at a fixed moment, so the dates always agree with each other.
const NOW = '2027-01-14T11:20';
const YESTERDAY = '2027-01-13';
const AVERAGE_FIRST_REPLY = '42 min';

const INITIAL_REQUESTS: HelpRequest[] = [
  { id: 1, title: 'Card reader at the Dock Street entrance won’t let anyone in', askedBy: 'Moira Fenwick', department: 'Facilities', askedAt: '2027-01-14T10:48', urgency: 'Urgent', assignee: null, status: 'Open' },
  { id: 2, title: 'Payroll export stops with a permissions error', askedBy: 'Tom Okafor', department: 'Finance', askedAt: '2027-01-14T09:12', urgency: 'Urgent', assignee: 'Priya Nair', status: 'Open' },
  { id: 3, title: 'Locked out after changing my password', askedBy: 'Ines Duarte', department: 'Sales', askedAt: '2027-01-14T11:05', urgency: 'Urgent', assignee: null, status: 'Open' },
  { id: 4, title: 'Laptop for a new starter on Monday 18 January', askedBy: 'Grace Whitlock', department: 'People', askedAt: '2027-01-13T15:30', urgency: 'Normal', assignee: 'Callum Reid', status: 'Open' },
  { id: 5, title: 'Board room calendar is showing double bookings', askedBy: 'Daniel Achterberg', department: 'Legal', askedAt: '2027-01-14T08:37', urgency: 'Normal', assignee: null, status: 'Open' },
  { id: 6, title: 'Second monitor flickers when my laptop is docked', askedBy: 'Sunita Rao', department: 'Design', askedAt: '2027-01-12T14:06', urgency: 'Low', assignee: 'Marcus Bell', status: 'Open' },
  { id: 7, title: 'Need access to the supplier contracts folder', askedBy: 'Ben Carmichael', department: 'Purchasing', askedAt: '2027-01-13T11:52', urgency: 'Normal', assignee: 'Ewa Nowak', status: 'Open' },
  { id: 8, title: 'Third floor printer prints everything twice', askedBy: 'Lorna Pike', department: 'Marketing', askedAt: '2027-01-13T09:20', urgency: 'Low', assignee: null, status: 'Open' },
  { id: 9, title: 'Video calls drop after about ten minutes', askedBy: 'Yusuf Demir', department: 'Sales', askedAt: '2027-01-12T16:41', urgency: 'Normal', assignee: 'Hana Suzuki', status: 'Open' },

  { id: 10, title: 'Cracked laptop screen', askedBy: 'Aoife Brennan', department: 'Operations', askedAt: '2027-01-11T10:15', urgency: 'Normal', assignee: 'Marcus Bell', status: 'Waiting', waitingFor: 'the replacement screen, due 15 Jan' },
  { id: 11, title: 'Stock system logs me out every few minutes', askedBy: 'Peter Lindqvist', department: 'Warehouse', askedAt: '2027-01-12T08:22', urgency: 'Urgent', assignee: 'Priya Nair', status: 'Waiting', waitingFor: 'the supplier to send a fix' },
  { id: 12, title: 'Add two more people to our design software licence', askedBy: 'Sunita Rao', department: 'Design', askedAt: '2027-01-08T13:47', urgency: 'Low', assignee: 'Ewa Nowak', status: 'Waiting', waitingFor: 'Finance to approve the cost' },
  { id: 13, title: 'Work phone not getting email', askedBy: 'Raymond Osei', department: 'Operations', askedAt: '2027-01-13T12:10', urgency: 'Normal', assignee: 'Callum Reid', status: 'Waiting', waitingFor: 'Raymond to bring the phone in' },

  { id: 14, title: 'Can’t connect to the office network from home', askedBy: 'Claire Dunmore', department: 'Finance', askedAt: '2027-01-14T08:05', urgency: 'Urgent', assignee: 'Hana Suzuki', status: 'Closed', closedAt: '2027-01-14T09:31' },
  { id: 15, title: 'Headset microphone not working', askedBy: 'Jonah Feld', department: 'Customer care', askedAt: '2027-01-13T14:18', urgency: 'Normal', assignee: 'Marcus Bell', status: 'Closed', closedAt: '2027-01-14T10:12' },
  { id: 16, title: 'Recover a spreadsheet I deleted by mistake', askedBy: 'Tom Okafor', department: 'Finance', askedAt: '2027-01-13T10:02', urgency: 'Urgent', assignee: 'Priya Nair', status: 'Closed', closedAt: '2027-01-13T11:25' },
  { id: 17, title: 'Change my surname on email and the staff list', askedBy: 'Hannah Moss', department: 'People', askedAt: '2027-01-12T09:44', urgency: 'Low', assignee: 'Ewa Nowak', status: 'Closed', closedAt: '2027-01-13T16:08' },
  { id: 18, title: 'Meeting room 4 screen has no picture', askedBy: 'Lorna Pike', department: 'Marketing', askedAt: '2027-01-13T08:51', urgency: 'Normal', assignee: 'Callum Reid', status: 'Closed', closedAt: '2027-01-13T09:40' },
  { id: 19, title: 'Close accounts for two people who left on 8 January', askedBy: 'Grace Whitlock', department: 'People', askedAt: '2027-01-11T09:03', urgency: 'Normal', assignee: 'Ewa Nowak', status: 'Closed', closedAt: '2027-01-11T11:17' },
  { id: 20, title: 'Suspicious email asking for bank details', askedBy: 'Claire Dunmore', department: 'Finance', askedAt: '2027-01-12T13:29', urgency: 'Urgent', assignee: 'Hana Suzuki', status: 'Closed', closedAt: '2027-01-12T13:58' },
  { id: 21, title: 'Wi-Fi is slow at the far end of the warehouse', askedBy: 'Peter Lindqvist', department: 'Warehouse', askedAt: '2027-01-07T15:36', urgency: 'Normal', assignee: 'Marcus Bell', status: 'Closed', closedAt: '2027-01-12T15:20' },
  { id: 22, title: 'Install the label printing app', askedBy: 'Aoife Brennan', department: 'Operations', askedAt: '2027-01-11T14:25', urgency: 'Low', assignee: 'Callum Reid', status: 'Closed', closedAt: '2027-01-12T10:33' },
  { id: 23, title: 'Laptop battery only lasts an hour', askedBy: 'Yusuf Demir', department: 'Sales', askedAt: '2027-01-08T11:08', urgency: 'Normal', assignee: 'Marcus Bell', status: 'Closed', closedAt: '2027-01-11T15:49' },
  { id: 24, title: 'Nobody can open the customer care inbox', askedBy: 'Jonah Feld', department: 'Customer care', askedAt: '2027-01-11T08:12', urgency: 'Urgent', assignee: 'Priya Nair', status: 'Closed', closedAt: '2027-01-11T08:55' },
];

function formatWhen(value: string) {
  const [date, time] = value.split('T');
  if (date === NOW.slice(0, 10)) return `today at ${time}`;
  if (date === YESTERDAY) return `yesterday at ${time}`;
  const day = new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  return `${day} at ${time}`;
}

// Urgent first, then whoever has waited longest. Closed requests show the latest first.
function sortIds(requests: HelpRequest[], status: Status) {
  return [...requests]
    .sort((a, b) =>
      status === 'Closed'
        ? (b.closedAt ?? '').localeCompare(a.closedAt ?? '')
        : URGENCIES.indexOf(a.urgency) - URGENCIES.indexOf(b.urgency) ||
          a.askedAt.localeCompare(b.askedAt),
    )
    .map((request) => request.id);
}

export default function Screen() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [status, setStatus] = useState<Status>('Open');
  // Sorted only when the view changes, so a row never jumps away while it is being edited.
  const [order, setOrder] = useState(() => sortIds(INITIAL_REQUESTS, 'Open'));
  const [notice, setNotice] = useState<Notice | null>(null);
  const [showDelay, setShowDelay] = useState(true);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const countOf = (value: Status) => requests.filter((request) => request.status === value).length;
  const visible = order
    .map((id) => requests.find((request) => request.id === id)!)
    .filter((request) => request.status === status);

  function showStatus(next: Status) {
    setStatus(next);
    setOrder(sortIds(requests, next));
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = STATUSES.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    showStatus(STATUSES[target]);
    document.getElementById(`tab-${STATUSES[target]}`)?.focus();
  }

  function update(request: HelpRequest, changes: Partial<HelpRequest>, text: string) {
    setRequests(requests.map((item) => (item.id === request.id ? { ...item, ...changes } : item)));
    setNotice({ text, before: request });
  }

  function assign(request: HelpRequest, assignee: string | null) {
    update(
      request,
      { assignee },
      assignee
        ? `“${request.title}” is now assigned to ${assignee}.`
        : `“${request.title}” is no longer assigned to anyone.`,
    );
  }

  function changeUrgency(request: HelpRequest, urgency: Urgency) {
    update(
      request,
      { urgency },
      `“${request.title}” changed from ${request.urgency} to ${urgency}.`,
    );
  }

  // Closing or reopening takes the row out of view, so keep keyboard focus nearby.
  function focusAfter(request: HelpRequest) {
    const index = visible.indexOf(request);
    const neighbour = visible[index + 1] ?? visible[index - 1];
    const row = neighbour && document.getElementById(`request-${neighbour.id}`);
    (row || panelRef.current)?.focus({ preventScroll: true });
  }

  function close(request: HelpRequest) {
    focusAfter(request);
    update(request, { status: 'Closed', closedAt: NOW }, `“${request.title}” is closed.`);
  }

  function reopen(request: HelpRequest) {
    focusAfter(request);
    update(
      request,
      { status: 'Open', closedAt: undefined },
      `“${request.title}” is open again.`,
    );
  }

  function undo(before: HelpRequest) {
    setRequests(requests.map((item) => (item.id === before.id ? before : item)));
    setNotice({ text: `Undone. “${before.title}” is back as it was.` });
    panelRef.current?.focus({ preventScroll: true });
  }

  function dismissNotice() {
    setNotice(null);
    panelRef.current?.focus({ preventScroll: true });
  }

  function dismissDelay() {
    setShowDelay(false);
    headingRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className="help">
      <header className="help-bar">
        <p className="help-wrap">
          <strong>Harbour</strong> IT help team
        </p>
      </header>

      {showDelay && (
        <section className="delay" aria-label="Service message">
          <div className="help-wrap delay-inner">
            <p>
              <strong>Email replies are delayed today.</strong> If a request is urgent, phone the
              person who asked.
            </p>
            <button type="button" className="delay-dismiss" onClick={dismissDelay}>
              Dismiss
            </button>
          </div>
        </section>
      )}

      <main>
        <div className="summary">
          <div className="help-wrap">
            <div className="summary-top">
              <div>
                <h1 ref={headingRef} tabIndex={-1}>
                  Help requests
                </h1>
                <p className="summary-week">This week, 11 to 15 January</p>
              </div>
              <dl className="figures">
                <div>
                  <dt>Open requests</dt>
                  <dd>{countOf('Open')}</dd>
                </div>
                <div>
                  <dt>Requests closed</dt>
                  <dd>{countOf('Closed')}</dd>
                </div>
                <div>
                  <dt>Average time to first reply</dt>
                  <dd>{AVERAGE_FIRST_REPLY}</dd>
                </div>
              </dl>
            </div>

            <div className="tabs" role="tablist" aria-label="Show requests that are">
              {STATUSES.map((value, index) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  id={`tab-${value}`}
                  aria-selected={value === status}
                  aria-controls="request-panel"
                  tabIndex={value === status ? 0 : -1}
                  onClick={() => showStatus(value)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                >
                  {value} <span className="tab-count">{countOf(value)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="help-wrap panel"
          id="request-panel"
          role="tabpanel"
          aria-labelledby={`tab-${status}`}
          tabIndex={-1}
          ref={panelRef}
        >
          {visible.length === 0 ? (
            <p className="empty">
              {status === 'Open' && 'No open requests. New ones will show here.'}
              {status === 'Waiting' && 'No requests are waiting on anyone.'}
              {status === 'Closed' && 'No requests have been closed this week.'}
            </p>
          ) : (
            <>
              <div className="request-grid column-names" aria-hidden="true">
                <span>Request</span>
                <div className="request-asked">
                  <span>Asked by</span>
                  <span>Asked</span>
                </div>
                <div className="request-actions">
                  <span>Urgency</span>
                  <span>Working on it</span>
                </div>
              </div>
              <ul className="requests" role="list">
                {visible.map((request) => (
                  <RequestRow
                    key={request.id}
                    request={request}
                    onAssign={(assignee) => assign(request, assignee)}
                    onUrgency={(urgency) => changeUrgency(request, urgency)}
                    onClose={() => close(request)}
                    onReopen={() => reopen(request)}
                  />
                ))}
              </ul>
            </>
          )}
        </div>
      </main>

      <div className="notice-area" role="status">
        {notice && (
          <div className="notice">
            <p>{notice.text}</p>
            <div className="notice-actions">
              {notice.before && (
                <button type="button" onClick={() => undo(notice.before!)}>
                  Undo
                </button>
              )}
              <button type="button" onClick={dismissNotice}>
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type RequestRowProps = {
  request: HelpRequest;
  onAssign: (assignee: string | null) => void;
  onUrgency: (urgency: Urgency) => void;
  onClose: () => void;
  onReopen: () => void;
};

function RequestRow({ request, onAssign, onUrgency, onClose, onReopen }: RequestRowProps) {
  const { id, title, askedBy, department, askedAt, urgency, assignee, status } = request;

  return (
    <li className="request-grid request" id={`request-${id}`} tabIndex={-1}>
      <div className="request-main">
        <h2>{title}</h2>
        {status === 'Waiting' && request.waitingFor && (
          <p className="request-note">Waiting for {request.waitingFor}</p>
        )}
        {status === 'Closed' && request.closedAt && (
          <p className="request-note">Closed {formatWhen(request.closedAt)}</p>
        )}
      </div>

      <div className="request-asked">
        <span>
          {askedBy}, {department}
        </span>
        <time dateTime={askedAt}>{formatWhen(askedAt)}</time>
      </div>

      <div className="request-actions">
        {status === 'Closed' ? (
          <>
            <span>{urgency}</span>
            <span className="request-assignee">{assignee ?? 'Not assigned'}</span>
            <button type="button" aria-label={`Reopen: ${title}`} onClick={onReopen}>
              Reopen
            </button>
          </>
        ) : (
          <>
            <div className="picker" data-urgency={urgency}>
              <select
                aria-label={`Urgency of: ${title}`}
                value={urgency}
                onChange={(event) => onUrgency(event.target.value as Urgency)}
              >
                {URGENCIES.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </div>
            <div className="picker request-assignee" data-empty={assignee === null}>
              <select
                aria-label={`Who is working on: ${title}`}
                value={assignee ?? ''}
                onChange={(event) => onAssign(event.target.value || null)}
              >
                <option value="">Not assigned</option>
                {TEAM.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </div>
            <button type="button" aria-label={`Close: ${title}`} onClick={onClose}>
              Close
            </button>
          </>
        )}
      </div>
    </li>
  );
}
