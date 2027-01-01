import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import './Screen.css';

type Status = 'open' | 'waiting' | 'closed';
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

type Message = {
  text: string;
  // The request as it was before the change, so the change can be undone.
  previous?: HelpRequest;
};

const TODAY = '2027-01-14';
const YESTERDAY = '2027-01-13';
const NOW = `${TODAY}T10:40`;

const AVERAGE_FIRST_REPLY = '48 min';

const TEAM = ['Ines', 'Kwame', 'Leila', 'Rory', 'Tomasz'];

const URGENCIES: Urgency[] = ['Low', 'Normal', 'Urgent'];

const TABS: { status: Status; label: string; empty: string }[] = [
  { status: 'open', label: 'Open', empty: 'No open requests. New ones will appear here.' },
  { status: 'waiting', label: 'Waiting', empty: 'No requests are waiting on anyone.' },
  { status: 'closed', label: 'Closed', empty: 'No requests have been closed this week.' },
];

const REQUESTS: HelpRequest[] = [
  { id: 1, title: 'Can’t sign in after a password reset', askedBy: 'Marcus Webb', department: 'Sales', askedAt: '2027-01-14T09:52', urgency: 'Urgent', assignee: null, status: 'open' },
  { id: 2, title: 'Shared finance folder has disappeared', askedBy: 'Priya Nair', department: 'Finance', askedAt: '2027-01-14T09:14', urgency: 'Urgent', assignee: 'Kwame', status: 'open' },
  { id: 3, title: 'Screen in meeting room 3 won’t turn on', askedBy: 'Helen Osei', department: 'Facilities', askedAt: '2027-01-14T10:21', urgency: 'Normal', assignee: null, status: 'open' },
  { id: 4, title: 'New starter needs a laptop by Monday', askedBy: 'Daniel Brandt', department: 'People team', askedAt: '2027-01-13T16:40', urgency: 'Normal', assignee: 'Ines', status: 'open' },
  { id: 5, title: 'Laptop battery only lasts an hour', askedBy: 'Aoife Brennan', department: 'Legal', askedAt: '2027-01-13T11:05', urgency: 'Low', assignee: null, status: 'open' },
  { id: 6, title: 'VPN drops every few minutes when working from home', askedBy: 'Yusuf Demir', department: 'Operations', askedAt: '2027-01-13T14:32', urgency: 'Normal', assignee: 'Tomasz', status: 'open' },
  { id: 7, title: 'Payroll access for maternity cover', askedBy: 'Grace Lim', department: 'Finance', askedAt: '2027-01-12T13:20', urgency: 'Normal', assignee: null, status: 'open' },
  { id: 8, title: 'Second floor printer is printing blank pages', askedBy: 'Owen Pritchard', department: 'Facilities', askedAt: '2027-01-12T09:45', urgency: 'Low', assignee: 'Rory', status: 'open' },
  { id: 9, title: 'Add Chloe and Samir to the support mailbox', askedBy: 'Beatriz Santos', department: 'Customer support', askedAt: '2027-01-14T08:47', urgency: 'Normal', assignee: null, status: 'open' },

  { id: 10, title: 'Design software licence has expired', askedBy: 'Jonas Keller', department: 'Marketing', askedAt: '2027-01-13T09:30', urgency: 'Urgent', assignee: 'Ines', status: 'waiting', waitingFor: 'Waiting for the supplier to renew it' },
  { id: 11, title: 'Replacement for a phone with a cracked screen', askedBy: 'Nathan Cole', department: 'Sales', askedAt: '2027-01-11T10:15', urgency: 'Normal', assignee: 'Leila', status: 'waiting', waitingFor: 'Waiting for the phone to be delivered' },
  { id: 12, title: 'Budget spreadsheet crashes when it opens', askedBy: 'Ruth Adeyemi', department: 'Finance', askedAt: '2027-01-12T15:50', urgency: 'Normal', assignee: 'Kwame', status: 'waiting', waitingFor: 'Waiting for Ruth to send the file' },
  { id: 13, title: 'Second monitor for a home desk', askedBy: 'Mei Tanaka', department: 'Product', askedAt: '2027-01-08T15:10', urgency: 'Low', assignee: 'Rory', status: 'waiting', waitingFor: 'Waiting for Mei’s manager to approve it' },

  { id: 14, title: 'Wi-Fi down on the third floor', askedBy: 'Callum Reid', department: 'Operations', askedAt: '2027-01-14T08:20', urgency: 'Urgent', assignee: 'Tomasz', status: 'closed', closedAt: '2027-01-14T09:35' },
  { id: 15, title: 'Calendar invites showing the wrong time', askedBy: 'Sofia Marino', department: 'Marketing', askedAt: '2027-01-13T15:25', urgency: 'Normal', assignee: 'Leila', status: 'closed', closedAt: '2027-01-14T09:05' },
  { id: 16, title: 'Headset microphone not picking up sound', askedBy: 'Dev Chaudhary', department: 'Customer support', askedAt: '2027-01-13T10:10', urgency: 'Normal', assignee: 'Rory', status: 'closed', closedAt: '2027-01-13T15:40' },
  { id: 17, title: 'Suspicious email asking for bank details', askedBy: 'Hannah Lindqvist', department: 'Finance', askedAt: '2027-01-13T09:02', urgency: 'Urgent', assignee: 'Kwame', status: 'closed', closedAt: '2027-01-13T09:48' },
  { id: 18, title: 'Turn off accounts for two leavers', askedBy: 'Daniel Brandt', department: 'People team', askedAt: '2027-01-12T16:15', urgency: 'Normal', assignee: 'Ines', status: 'closed', closedAt: '2027-01-13T09:20' },
  { id: 19, title: 'Lost phone needs to be locked', askedBy: 'Isaac Boateng', department: 'Sales', askedAt: '2027-01-12T12:40', urgency: 'Urgent', assignee: 'Leila', status: 'closed', closedAt: '2027-01-12T12:58' },
  { id: 20, title: 'Can’t open scanned contracts', askedBy: 'Aoife Brennan', department: 'Legal', askedAt: '2027-01-12T10:30', urgency: 'Normal', assignee: 'Tomasz', status: 'closed', closedAt: '2027-01-12T14:10' },
  { id: 21, title: 'Move desk phone to the new office', askedBy: 'Helen Osei', department: 'Facilities', askedAt: '2027-01-11T14:00', urgency: 'Low', assignee: 'Rory', status: 'closed', closedAt: '2027-01-12T11:25' },
  { id: 22, title: 'Laptop stuck on the update screen', askedBy: 'Peter Novak', department: 'Product', askedAt: '2027-01-11T09:18', urgency: 'Urgent', assignee: 'Kwame', status: 'closed', closedAt: '2027-01-11T11:05' },
  { id: 23, title: 'Guest Wi-Fi for Tuesday’s visitors', askedBy: 'Amara Diallo', department: 'Operations', askedAt: '2027-01-11T11:45', urgency: 'Normal', assignee: 'Tomasz', status: 'closed', closedAt: '2027-01-11T16:30' },
  { id: 24, title: 'New name on email after getting married', askedBy: 'Lucy Hargreaves', department: 'People team', askedAt: '2027-01-08T14:25', urgency: 'Low', assignee: 'Ines', status: 'closed', closedAt: '2027-01-11T10:15' },
  { id: 25, title: 'Docking station doesn’t charge the laptop', askedBy: 'Viktor Hale', department: 'Legal', askedAt: '2027-01-08T11:55', urgency: 'Normal', assignee: 'Leila', status: 'closed', closedAt: '2027-01-11T13:40' },
];

function formatWhen(iso: string) {
  const [day, time] = iso.split('T');
  if (day === TODAY) return `Today, ${time}`;
  if (day === YESTERDAY) return `Yesterday, ${time}`;
  const date = new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  return `${date.replace(',', '')}, ${time}`;
}

// Closed requests run latest first. The rest run most urgent first, then oldest.
function sortFor(status: Status, requests: HelpRequest[]) {
  return [...requests].sort((a, b) => {
    if (status === 'closed') return (b.closedAt ?? '').localeCompare(a.closedAt ?? '');
    return (
      URGENCIES.indexOf(b.urgency) - URGENCIES.indexOf(a.urgency) ||
      a.askedAt.localeCompare(b.askedAt)
    );
  });
}

const titleId = (id: number) => `help-request-${id}`;
const tabId = (status: Status) => `help-tab-${status}`;

export default function Screen() {
  const [requests, setRequests] = useState(() => sortFor('open', REQUESTS));
  const [tab, setTab] = useState<Status>('open');
  const [showNotice, setShowNotice] = useState(true);
  const [message, setMessage] = useState<Message | null>(null);
  const focusAfterRender = useRef<string | null>(null);

  // When a control removes itself, move focus somewhere sensible nearby.
  useEffect(() => {
    if (!focusAfterRender.current) return;
    const target =
      document.getElementById(focusAfterRender.current) ?? document.getElementById('help-panel');
    target?.focus();
    focusAfterRender.current = null;
  });

  const count = (status: Status) => requests.filter((r) => r.status === status).length;
  const visible = requests.filter((r) => r.status === tab);
  const currentTab = TABS.find((t) => t.status === tab)!;

  // Sorting only happens here, so rows stay put while they are being changed.
  function switchTab(status: Status) {
    setTab(status);
    setRequests((current) => sortFor(status, current));
  }

  function handleTabKeys(event: KeyboardEvent) {
    const index = TABS.findIndex((t) => t.status === tab);
    const last = TABS.length - 1;
    let next: number;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    switchTab(TABS[next].status);
    document.getElementById(tabId(TABS[next].status))?.focus();
  }

  function update(request: HelpRequest, changes: Partial<HelpRequest>, text: string) {
    setRequests((current) =>
      current.map((r) => (r.id === request.id ? { ...r, ...changes } : r)),
    );
    setMessage({ text, previous: request });
  }

  function assign(request: HelpRequest, assignee: string | null) {
    const text = assignee
      ? `Assigned “${request.title}” to ${assignee}.`
      : `No one is assigned to “${request.title}” now.`;
    update(request, { assignee }, text);
  }

  function changeUrgency(request: HelpRequest, urgency: Urgency) {
    update(request, { urgency }, `Changed “${request.title}” to ${urgency}.`);
  }

  function focusNeighbour(request: HelpRequest) {
    const index = visible.indexOf(request);
    const neighbour = visible[index + 1] ?? visible[index - 1];
    focusAfterRender.current = neighbour ? titleId(neighbour.id) : 'help-panel';
  }

  function close(request: HelpRequest) {
    focusNeighbour(request);
    update(request, { status: 'closed', closedAt: NOW }, `Closed “${request.title}”.`);
  }

  function reopen(request: HelpRequest) {
    focusNeighbour(request);
    update(
      request,
      { status: 'open', closedAt: undefined },
      `Reopened “${request.title}”. It’s back in Open.`,
    );
  }

  function undo(previous: HelpRequest) {
    focusAfterRender.current = titleId(previous.id);
    setRequests((current) => current.map((r) => (r.id === previous.id ? previous : r)));
    setMessage({ text: `Undone. “${previous.title}” is back as it was.` });
  }

  return (
    <div className="help">
      {showNotice && (
        <section className="help-notice" aria-label="Notice">
          <div className="help-width help-notice-inner">
            <p>
              <strong>Email replies are delayed today.</strong> If a request is urgent, phone the
              person instead.
            </p>
            <button
              type="button"
              className="help-text-button"
              onClick={() => {
                focusAfterRender.current = 'help-title';
                setShowNotice(false);
              }}
            >
              Dismiss<span className="help-hidden"> notice about email delays</span>
            </button>
          </div>
        </section>
      )}

      <main>
        <header className="help-header">
          <div className="help-width">
            <div className="help-summary">
              <h1 id="help-title" tabIndex={-1}>
                Help requests
              </h1>
              <section aria-labelledby="help-week">
                <h2 id="help-week">This week</h2>
                <dl className="help-figures">
                  <div>
                    <dt>Open requests</dt>
                    <dd>{count('open')}</dd>
                  </div>
                  <div>
                    <dt>Requests closed</dt>
                    <dd>{count('closed')}</dd>
                  </div>
                  <div>
                    <dt>Average time to first reply</dt>
                    <dd>{AVERAGE_FIRST_REPLY}</dd>
                  </div>
                </dl>
              </section>
            </div>

            <div
              className="help-tabs"
              role="tablist"
              aria-label="Requests by status"
              onKeyDown={handleTabKeys}
            >
              {TABS.map(({ status, label }) => (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  id={tabId(status)}
                  aria-selected={tab === status}
                  aria-controls="help-panel"
                  tabIndex={tab === status ? 0 : -1}
                  onClick={() => switchTab(status)}
                >
                  {label} <span className="help-count">{count(status)}</span>
                </button>
              ))}
            </div>
          </div>
        </header>

        <div
          id="help-panel"
          className="help-width help-panel"
          role="tabpanel"
          aria-labelledby={tabId(tab)}
          tabIndex={-1}
        >
          <h2 className="help-hidden">{currentTab.label} requests</h2>
          {visible.length === 0 ? (
            <p className="help-empty">{currentTab.empty}</p>
          ) : (
            <>
              <div className="help-columns" aria-hidden="true">
                <span>Request</span>
                <span>Asked by</span>
                <span>When</span>
                <span>Urgency</span>
                <span>{tab === 'closed' ? 'Worked on by' : 'Working on it'}</span>
              </div>
              <ul className="help-list" role="list">
                {visible.map((request) => (
                  <RequestRow
                    key={request.id}
                    request={request}
                    onAssign={(assignee) => assign(request, assignee)}
                    onChangeUrgency={(urgency) => changeUrgency(request, urgency)}
                    onClose={() => close(request)}
                    onReopen={() => reopen(request)}
                  />
                ))}
              </ul>
            </>
          )}
        </div>
      </main>

      <div className={message ? 'help-message help-message-shown' : 'help-message'}>
        <p role="status">{message?.text}</p>
        {message && (
          <div className="help-message-actions">
            {message.previous && (
              <button
                type="button"
                className="help-text-button"
                onClick={() => undo(message.previous!)}
              >
                Undo
              </button>
            )}
            <button
              type="button"
              className="help-text-button"
              onClick={() => {
                focusAfterRender.current = 'help-panel';
                setMessage(null);
              }}
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

type RequestRowProps = {
  request: HelpRequest;
  onAssign: (assignee: string | null) => void;
  onChangeUrgency: (urgency: Urgency) => void;
  onClose: () => void;
  onReopen: () => void;
};

function RequestRow({ request, onAssign, onChangeUrgency, onClose, onReopen }: RequestRowProps) {
  const { id, title, askedBy, department, askedAt, urgency, assignee, status } = request;
  const urgencyId = `help-urgency-${id}`;
  const assigneeId = `help-assignee-${id}`;

  return (
    <li className="help-row">
      <div className="help-about">
        <div className="help-name">
          <h3 id={titleId(id)} tabIndex={-1}>
            {title}
          </h3>
          {status === 'waiting' && <p>{request.waitingFor}</p>}
          {status === 'closed' && request.closedAt && (
            <p>Closed: {formatWhen(request.closedAt)}</p>
          )}
        </div>
        <p className="help-asker">
          <span className="help-hidden">Asked by </span>
          {askedBy}, {department}
        </p>
        <time className="help-when" dateTime={askedAt}>
          {formatWhen(askedAt)}
        </time>
      </div>

      {status === 'closed' ? (
        <div className="help-controls">
          <p className="help-field">
            <span className="help-label">Urgency </span>
            <span className="help-value">{urgency}</span>
          </p>
          <p className="help-field help-field-assignee">
            <span className="help-label">Worked on by </span>
            <span className="help-value">{assignee ?? 'No one'}</span>
          </p>
          <button type="button" className="help-button" onClick={onReopen}>
            Reopen<span className="help-hidden"> {title}</span>
          </button>
        </div>
      ) : (
        <div className="help-controls">
          <div className="help-field">
            <label className="help-label" htmlFor={urgencyId}>
              Urgency<span className="help-hidden"> of {title}</span>
            </label>
            <span className={`help-select help-select-${urgency.toLowerCase()}`}>
              <select
                id={urgencyId}
                value={urgency}
                onChange={(event) => onChangeUrgency(event.target.value as Urgency)}
              >
                {URGENCIES.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </span>
          </div>
          <div className="help-field help-field-assignee">
            <label className="help-label" htmlFor={assigneeId}>
              Working on it<span className="help-hidden">: {title}</span>
            </label>
            <span className={assignee ? 'help-select' : 'help-select help-select-unassigned'}>
              <select
                id={assigneeId}
                value={assignee ?? ''}
                onChange={(event) => onAssign(event.target.value || null)}
              >
                <option value="">No one yet</option>
                {TEAM.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </span>
          </div>
          <button type="button" className="help-button" onClick={onClose}>
            Close<span className="help-hidden"> {title}</span>
          </button>
        </div>
      )}
    </li>
  );
}
