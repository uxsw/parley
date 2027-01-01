import { useEffect, useRef, useState } from 'react';
import './Screen.css';

type Status = 'confirmed' | 'waiting' | 'cancelled';

type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  start: string;
  end: string;
  people: number;
  status: Status;
};

const STATUS_LABELS: Record<Status, string> = {
  confirmed: 'Confirmed',
  waiting: 'Waiting for approval',
  cancelled: 'Cancelled',
};

const TODAYS_BOOKINGS: Booking[] = [
  { id: 1, room: 'Meeting room 2', bookedBy: 'Tomasz Zielinski', start: '09:00', end: '09:30', people: 4, status: 'confirmed' },
  { id: 2, room: 'Boardroom', bookedBy: 'Helen Marsh', start: '09:30', end: '11:00', people: 12, status: 'confirmed' },
  { id: 3, room: 'Interview room', bookedBy: 'Yusuf Demir', start: '10:00', end: '10:45', people: 3, status: 'confirmed' },
  { id: 4, room: 'Training room', bookedBy: 'Bronagh Kelly', start: '11:00', end: '12:30', people: 24, status: 'waiting' },
  { id: 5, room: 'Meeting room 4', bookedBy: 'Ifeoma Eze', start: '11:30', end: '12:00', people: 6, status: 'cancelled' },
  { id: 6, room: 'Boardroom', bookedBy: 'Daniel Osei-Mensah', start: '13:00', end: '14:00', people: 10, status: 'waiting' },
  { id: 7, room: 'Meeting room 2', bookedBy: 'Mei Lin Tan', start: '14:00', end: '15:00', people: 5, status: 'confirmed' },
  { id: 8, room: 'Project room', bookedBy: 'Zoë Lindqvist', start: '15:30', end: '17:00', people: 8, status: 'confirmed' },
];

// Lower-case and drop accents, so "zoe" finds "Zoë".
function normalise(text: string) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

function matches(booking: Booking, query: string) {
  const text = normalise(`${booking.room} ${booking.bookedBy}`);
  return normalise(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function resultSummary(found: number, total: number, query: string) {
  if (!query) return `${total} bookings today`;
  if (found === 0) return `No bookings match “${query}”`;
  return `Showing ${found} of ${total} bookings`;
}

export default function Screen() {
  const [bookings, setBookings] = useState(TODAYS_BOOKINGS);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Booking | null>(null);
  const [notice, setNotice] = useState('');

  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const rowRef = useRef<HTMLTableRowElement | null>(null);

  const query = search.trim();
  const visible = bookings.filter((booking) => matches(booking, query));
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  function askToCancel(booking: Booking, button: HTMLButtonElement) {
    rowRef.current = button.closest('tr');
    setNotice('');
    setSelected(booking);
  }

  function cancelBooking() {
    if (!selected) return;
    const { id, room, start, end } = selected;

    dialogRef.current?.close();
    // The button that opened the dialog is about to go, so keep focus on its row.
    rowRef.current?.focus({ preventScroll: true });

    setBookings((current) =>
      current.map((booking) =>
        booking.id === id ? { ...booking, status: 'cancelled' } : booking,
      ),
    );
    setNotice(`Booking cancelled. ${room} is now free from ${start} to ${end}.`);
  }

  function dismissNotice() {
    setNotice('');
    const target = rowRef.current?.isConnected ? rowRef.current : searchRef.current;
    target?.focus({ preventScroll: true });
  }

  function clearSearch() {
    setSearch('');
    searchRef.current?.focus();
  }

  return (
    <div className="bookings">
      <header className="bookings-header">
        <div className="bookings-header-inner">
          <div>
            <h1>Room bookings</h1>
            <p className="bookings-date">Harbour front desk, {today}</p>
          </div>
          <search className="bookings-search">
            <label htmlFor="booking-search">Search by room or person</label>
            <input
              ref={searchRef}
              id="booking-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </search>
        </div>
      </header>

      <main className="bookings-main">
        <p
          className={visible.length ? 'bookings-summary' : 'bookings-summary is-empty'}
          role="status"
        >
          {resultSummary(visible.length, bookings.length, query)}
        </p>

        {visible.length === 0 ? (
          <div className="bookings-empty">
            <p>Check the spelling, or try just a first name, a last name or part of the room name.</p>
            <button type="button" className="button" onClick={clearSearch}>
              Clear search
            </button>
          </div>
        ) : (
          // Roles are explicit because the phone layout changes how the table is displayed,
          // which makes some browsers stop treating it as a table.
          <table className="bookings-table" role="table" aria-label="Today’s bookings">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Time</th>
                <th role="columnheader" scope="col">Room</th>
                <th role="columnheader" scope="col">Booked by</th>
                <th role="columnheader" scope="col" className="cell-people">People</th>
                <th role="columnheader" scope="col">Status</th>
                <th role="columnheader" scope="col">
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {visible.map((booking) => (
                <tr
                  key={booking.id}
                  role="row"
                  tabIndex={-1}
                  className={booking.status === 'cancelled' ? 'is-cancelled' : undefined}
                >
                  <td role="cell" className="cell-time">
                    {booking.start} to {booking.end}
                  </td>
                  <th role="rowheader" scope="row" className="cell-room">
                    {booking.room}
                  </th>
                  <td role="cell" className="cell-person">{booking.bookedBy}</td>
                  <td role="cell" className="cell-people">
                    {booking.people}
                    <span className="people-unit"> people</span>
                  </td>
                  <td role="cell" className="cell-status">
                    <span className={`status status-${booking.status}`}>
                      {STATUS_LABELS[booking.status]}
                    </span>
                  </td>
                  <td role="cell" className="cell-action">
                    {booking.status !== 'cancelled' && (
                      <button
                        type="button"
                        className="button"
                        onClick={(event) => askToCancel(booking, event.currentTarget)}
                      >
                        Cancel booking
                        <span className="visually-hidden">
                          {' '}for {booking.room}, {booking.start} to {booking.end}
                        </span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>

      <div className={notice ? 'notice is-open' : 'notice'}>
        <p role="status">{notice}</p>
        {notice && (
          <button type="button" onClick={dismissNotice}>
            Dismiss
          </button>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="confirm"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-text"
        onClose={() => setSelected(null)}
      >
        {selected && (
          <>
            <h2 id="confirm-title">Cancel this booking?</h2>
            <div id="confirm-text">
              <p className="confirm-booking">
                <strong>
                  {selected.room}, {selected.start} to {selected.end}
                </strong>
                <br />
                Booked by {selected.bookedBy} for {selected.people} people
              </p>
              <p>The room is given away straight away, so you may not be able to get it back.</p>
            </div>
            <div className="confirm-actions">
              <button type="button" className="button" onClick={() => dialogRef.current?.close()}>
                Keep booking
              </button>
              <button type="button" className="button button-danger" onClick={cancelBooking}>
                Cancel booking
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
