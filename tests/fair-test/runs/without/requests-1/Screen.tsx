import { useRef, useState } from "react";
import "./Screen.css";

type Status = "open" | "waiting" | "closed";
type Urgency = "Low" | "Normal" | "Urgent";

type HelpRequest = {
  id: number;
  title: string;
  askedBy: string;
  askedAt: string;
  urgency: Urgency;
  assignee: string | null;
  status: Status;
};

type Outcome = {
  message: string;
  // The request as it was before the change, so it can be put back.
  before?: HelpRequest;
};

const TEAM = ["Amara Obi", "Callum Reid", "Ellie Marsh", "Jonas Beck", "Ravi Menon"];
const URGENCIES: Urgency[] = ["Low", "Normal", "Urgent"];
const AVERAGE_FIRST_REPLY = "1 h 45 min";

const TABS: { status: Status; label: string; empty: string }[] = [
  { status: "open", label: "Open", empty: "No open requests. New ones will show here." },
  { status: "waiting", label: "Waiting", empty: "No requests are waiting." },
  { status: "closed", label: "Closed", empty: "No requests have been closed this week." },
];

// Newest first.
const REQUESTS: HelpRequest[] = [
  { id: 2231, title: "Card reader at the Leith front desk won’t take payments", askedBy: "Moira Sinclair", askedAt: "Today at 10:52", urgency: "Urgent", assignee: null, status: "open" },
  { id: 2230, title: "Can’t sign in after changing my password", askedBy: "Daniel Achterberg", askedAt: "Today at 10:31", urgency: "Urgent", assignee: "Ravi Menon", status: "open" },
  { id: 2229, title: "Second monitor for the desk by the window, 3rd floor", askedBy: "Yusuf Demir", askedAt: "Today at 09:47", urgency: "Low", assignee: null, status: "open" },
  { id: 2228, title: "Shared payroll folder says I don’t have access", askedBy: "Grace Nwosu", askedAt: "Today at 09:15", urgency: "Normal", assignee: "Ellie Marsh", status: "open" },
  { id: 2226, title: "VPN drops every few minutes when I work from home", askedBy: "Tomasz Zielinski", askedAt: "Today at 08:40", urgency: "Normal", assignee: "Jonas Beck", status: "open" },
  { id: 2225, title: "Laptop and accounts for a new starter on Monday", askedBy: "Helen Prior", askedAt: "Yesterday at 16:22", urgency: "Urgent", assignee: "Amara Obi", status: "open" },
  { id: 2223, title: "Calendar invites show up an hour late on my phone", askedBy: "Sofia Marchetti", askedAt: "Yesterday at 14:05", urgency: "Normal", assignee: null, status: "open" },
  { id: 2221, title: "2nd floor printer leaves grey lines down the page", askedBy: "Ben Hartley", askedAt: "Yesterday at 11:38", urgency: "Low", assignee: "Callum Reid", status: "open" },

  { id: 2224, title: "Replacement charger for a Dell laptop", askedBy: "Nadia Rahman", askedAt: "Yesterday at 15:10", urgency: "Normal", assignee: "Callum Reid", status: "waiting" },
  { id: 2219, title: "Licence for the drawing software used by Facilities", askedBy: "Owen Gallagher", askedAt: "Wednesday at 13:26", urgency: "Normal", assignee: "Ellie Marsh", status: "waiting" },
  { id: 2214, title: "Phone screen cracked, needs sending for repair", askedBy: "Ingrid Solberg", askedAt: "Tuesday at 10:02", urgency: "Low", assignee: "Jonas Beck", status: "waiting" },
  { id: 2209, title: "Move the old supplier mailbox to the new team", askedBy: "Marcus Bell", askedAt: "Monday at 15:48", urgency: "Normal", assignee: null, status: "waiting" },

  { id: 2227, title: "Meeting room 4 screen stays black", askedBy: "Aisha Karim", askedAt: "Today at 08:55", urgency: "Urgent", assignee: "Callum Reid", status: "closed" },
  { id: 2222, title: "Locked out of the expenses system", askedBy: "Peter Lindgren", askedAt: "Yesterday at 12:17", urgency: "Normal", assignee: "Ravi Menon", status: "closed" },
  { id: 2220, title: "Suspicious email asking for bank details", askedBy: "Chloe Bannerman", askedAt: "Yesterday at 09:03", urgency: "Urgent", assignee: "Amara Obi", status: "closed" },
  { id: 2218, title: "Headset microphone not picked up on calls", askedBy: "Luis Carvalho", askedAt: "Wednesday at 11:40", urgency: "Normal", assignee: "Ellie Marsh", status: "closed" },
  { id: 2217, title: "Add two people to the events mailing list", askedBy: "Ruth Abara", askedAt: "Wednesday at 09:21", urgency: "Low", assignee: "Jonas Beck", status: "closed" },
  { id: 2215, title: "Wi-Fi very slow in the warehouse office", askedBy: "Craig Donnelly", askedAt: "Tuesday at 14:33", urgency: "Urgent", assignee: "Jonas Beck", status: "closed" },
  { id: 2212, title: "Recover a spreadsheet deleted last week", askedBy: "Mei Tanaka", askedAt: "Tuesday at 08:49", urgency: "Normal", assignee: "Ravi Menon", status: "closed" },
  { id: 2210, title: "Door pass stopped working on the side entrance", askedBy: "Fraser Milne", askedAt: "Monday at 16:30", urgency: "Normal", assignee: "Callum Reid", status: "closed" },
  { id: 2207, title: "Update the name on my email account", askedBy: "Leila Haddad", askedAt: "Monday at 09:12", urgency: "Low", assignee: "Amara Obi", status: "closed" },
];

export default function Screen() {
  const [requests, setRequests] = useState(REQUESTS);
  const [status, setStatus] = useState<Status>("open");
  const [showNotice, setShowNotice] = useState(true);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const pageHeading = useRef<HTMLHeadingElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const titles = useRef(new Map<number, HTMLHeadingElement>());

  const count = (s: Status) => requests.filter((r) => r.status === s).length;
  const shown = requests.filter((r) => r.status === status);
  const tab = TABS.find((t) => t.status === status)!;
  const isClosed = status === "closed";

  function replace(next: HelpRequest) {
    setRequests((all) => all.map((r) => (r.id === next.id ? next : r)));
  }

  function change(request: HelpRequest, changes: Partial<HelpRequest>, message: string) {
    replace({ ...request, ...changes });
    setOutcome({ message, before: request });
  }

  // The row is about to leave the list, so move keyboard focus to its neighbour.
  function move(request: HelpRequest, to: Status, message: string) {
    const index = shown.indexOf(request);
    const neighbour = shown[index + 1] ?? shown[index - 1];
    const target = neighbour ? titles.current.get(neighbour.id) : listHeading.current;
    target?.focus({ preventScroll: true });
    change(request, { status: to }, message);
  }

  function undo(before: HelpRequest) {
    replace(before);
    setOutcome({ message: `Undone. “${before.title}” is back as it was.` });
    listHeading.current?.focus({ preventScroll: true });
  }

  function dismissOutcome() {
    setOutcome(null);
    listHeading.current?.focus({ preventScroll: true });
  }

  function dismissNotice() {
    setShowNotice(false);
    pageHeading.current?.focus({ preventScroll: true });
  }

  return (
    <div className="screen">
      {showNotice && (
        <aside className="notice" aria-label="Service message">
          <div className="notice-inner">
            <p>
              <strong>Email replies are delayed today.</strong> If a request is urgent, phone the
              person instead.
            </p>
            <button type="button" onClick={dismissNotice}>
              Dismiss
            </button>
          </div>
        </aside>
      )}

      <header className="band">
        <div className="band-inner">
          <div className="heading">
            <p className="brand">Harbour IT help</p>
            <h1 ref={pageHeading} tabIndex={-1}>
              Help requests
            </h1>
          </div>

          <section className="week" aria-labelledby="week-heading">
            <h2 id="week-heading">This week</h2>
            <dl>
              <div>
                <dt>Open requests</dt>
                <dd>{count("open")}</dd>
              </div>
              <div>
                <dt>Requests closed</dt>
                <dd>{count("closed")}</dd>
              </div>
              <div>
                <dt>Average time to first reply</dt>
                <dd>{AVERAGE_FIRST_REPLY}</dd>
              </div>
            </dl>
          </section>

          <div className="tabs" role="group" aria-label="Choose which requests to show">
            {TABS.map((t) => (
              <button
                key={t.status}
                type="button"
                aria-pressed={t.status === status}
                onClick={() => setStatus(t.status)}
              >
                {t.label} <span className="tab-count">{count(t.status)}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="list">
        <h2 className="visually-hidden" ref={listHeading} tabIndex={-1}>
          {tab.label} requests
        </h2>

        {shown.length === 0 ? (
          <p className="empty">{tab.empty}</p>
        ) : (
          <>
            <div className="columns" aria-hidden="true">
              <span>Request</span>
              <span>Urgency</span>
              <span>{isClosed ? "Worked on by" : "Working on it"}</span>
            </div>
            <ul>
              {shown.map((request) => (
                <li key={request.id} className="request">
                  <div className="request-about">
                    <h3
                      tabIndex={-1}
                      ref={(el) => {
                        if (el) titles.current.set(request.id, el);
                        else titles.current.delete(request.id);
                      }}
                    >
                      {request.title}
                    </h3>
                    <p>
                      <span className="asked-by">{request.askedBy}</span>{" "}
                      <span className="asked-at">{request.askedAt}</span>
                    </p>
                  </div>

                  {isClosed ? (
                    <>
                      <div className="field">
                        <span className="field-label">Urgency</span>
                        <span className="field-text">{request.urgency}</span>
                      </div>
                      <div className="field">
                        <span className="field-label">Worked on by</span>
                        <span className="field-text">{request.assignee ?? "No one"}</span>
                      </div>
                      <button
                        type="button"
                        className="row-button"
                        aria-label={`Reopen ${request.title}`}
                        onClick={() =>
                          move(request, "open", `Reopened “${request.title}”. It’s now in Open.`)
                        }
                      >
                        Reopen
                      </button>
                    </>
                  ) : (
                    <>
                      <label className="field">
                        <span className="field-label">Urgency</span>
                        <span className="select" data-tone={request.urgency.toLowerCase()}>
                          <select
                            aria-label={`Urgency of ${request.title}`}
                            value={request.urgency}
                            onChange={(e) => {
                              const urgency = e.target.value as Urgency;
                              change(
                                request,
                                { urgency },
                                `Changed “${request.title}” from ${request.urgency} to ${urgency}.`,
                              );
                            }}
                          >
                            {URGENCIES.map((u) => (
                              <option key={u}>{u}</option>
                            ))}
                          </select>
                        </span>
                      </label>
                      <label className="field">
                        <span className="field-label">Working on it</span>
                        <span className="select" data-tone={request.assignee ? "normal" : "unassigned"}>
                          <select
                            aria-label={`Working on it: ${request.title}`}
                            value={request.assignee ?? ""}
                            onChange={(e) => {
                              const assignee = e.target.value || null;
                              change(
                                request,
                                { assignee },
                                assignee
                                  ? `Assigned “${request.title}” to ${assignee}.`
                                  : `No one is working on “${request.title}” now.`,
                              );
                            }}
                          >
                            <option value="">No one yet</option>
                            {TEAM.map((name) => (
                              <option key={name}>{name}</option>
                            ))}
                          </select>
                        </span>
                      </label>
                      <button
                        type="button"
                        className="row-button"
                        aria-label={`Close ${request.title}`}
                        onClick={() => move(request, "closed", `Closed “${request.title}”.`)}
                      >
                        Close
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </main>

      <div className={outcome ? "outcome" : undefined}>
        <p role="status">{outcome?.message}</p>
        {outcome && (
          <div className="outcome-buttons">
            {outcome.before && (
              <button type="button" onClick={() => undo(outcome.before!)}>
                Undo
              </button>
            )}
            <button type="button" onClick={dismissOutcome}>
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
