import { useEffect, useRef, useState } from 'react';
import './Screen.css';

type Status = 'confirmed' | 'waiting' | 'cancelled';

type Booking = {
  id: number;
  room: string;
  person: string;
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
  { id: 1, room: 'Slipway', person: 'Priya Nair', start: '08:30', end: '09:15', people: 4, status: 'confirmed' },
  { id: 2, room: 'Breakwater', person: 'Tom Ashworth', start: '09:00', end: '10:30', people: 14, status: 'confirmed' },
  { id: 3, room: 'Lantern', person: 'Mei-Ling Chua', start: '10:00', end: '10:30', people: 2, status: 'cancelled' },
  { id: 4, room: 'Lantern', person: 'Declan O’Rourke', start: '10:00', end: '11:00', people: 3, status: 'confirmed' },
  { id: 5, room: 'Mooring', person: 'Agnieszka Zielińska', start: '11:30', end: '12:30', people: 8, status: 'waiting' },
  { id: 6, room: 'Breakwater', person: 'Samuel Okafor', start: '13:00', end: '14:00', people: 12, status: 'confirmed' },
  { id: 7, room: 'Slipway', person: 'Hannah Whitcombe', start: '14:15', end: '15:00', people: 5, status: 'waiting' },
  { id: 8, room: 'Quayside', person: 'Tom Ashworth', start: '15:30', end: '17:00', people: 20, status: 'confirmed' },
];

// Lets "orourke", "mei ling" and "zielinska" find the names as they are written.
function toWords(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\p{M}'’]/gu, '')
    .replace(/-/g, ' ')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

function matches(booking: Booking, searchWords: string[]) {
  const text = toWords(`${booking.room} ${booking.person}`).join(' ');
  return searchWords.every((word) => text.includes(word));
}

function timeRange(booking: Booking) {
  return `${booking.start} to ${booking.end}`;
}

function focusRoom(id: number) {
  document.getElementById(`booking-${id}`)?.focus();
}

export default function Screen() {
  const [bookings, setBookings] = useState(TODAYS_BOOKINGS);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Booking | null>(null);
  const [justCancelled, setJustCancelled] = useState<Booking | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const searchWords = toWords(search);
  const visible = bookings.filter((booking) => matches(booking, searchWords));

  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  let summary = `${bookings.length} bookings today`;
  if (visible.length === 0) {
    summary = `No bookings match “${search.trim()}”`;
  } else if (searchWords.length > 0) {
    summary = `Showing ${visible.length} of ${bookings.length} bookings`;
  }

  useEffect(() => {
    if (selected && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [selected]);

  // The button that opened the dialog has gone, so keep keyboard users on the same booking.
  useEffect(() => {
    if (justCancelled) {
      focusRoom(justCancelled.id);
    }
  }, [justCancelled]);

  function changeSearch(value: string) {
    setSearch(value);
    setJustCancelled(null);
  }

  function askToCancel(booking: Booking) {
    setJustCancelled(null);
    setSelected(booking);
  }

  function cancelSelected() {
    if (!selected) return;
    dialogRef.current?.close();
    setBookings((current) =>
      current.map((booking) =>
        booking.id === selected.id ? { ...booking, status: 'cancelled' } : booking,
      ),
    );
    setJustCancelled(selected);
  }

  return (
    <div className="bookings">
      <header className="bookings-header">
        <div className="bookings-header-inner">
          <div>
            <h1>Room bookings</h1>
            <p className="bookings-date">{today}</p>
          </div>
          <form
            className="bookings-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="bookings-search">Search by room or person</label>
            <input
              ref={searchRef}
              id="bookings-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={search}
              onChange={(event) => changeSearch(event.target.value)}
            />
          </form>
        </div>
      </header>

      <main className="bookings-main">
        <p className="bookings-summary" role="status">
          {summary}
        </p>

        {visible.length === 0 ? (
          <div className="bookings-empty">
            <p>Check the spelling, or try just a surname or part of the room name.</p>
            <button
              type="button"
              className="bookings-button"
              onClick={() => {
                changeSearch('');
                searchRef.current?.focus();
              }}
            >
              Clear search
            </button>
          </div>
        ) : (
          // The roles keep this a table for screen readers when the phone layout changes its display.
          <table className="bookings-table" role="table" aria-label="Today’s room bookings">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Time</th>
                <th role="columnheader" scope="col">Room</th>
                <th role="columnheader" scope="col">Booked by</th>
                <th role="columnheader" scope="col" className="bookings-people">People</th>
                <th role="columnheader" scope="col">Status</th>
                <th role="columnheader" scope="col">
                  <span className="bookings-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {visible.map((booking) => (
                <tr key={booking.id} role="row" className={`is-${booking.status}`}>
                  <td role="cell" className="bookings-time">{timeRange(booking)}</td>
                  <th
                    id={`booking-${booking.id}`}
                    role="rowheader"
                    scope="row"
                    tabIndex={-1}
                    className="bookings-room"
                  >
                    {booking.room}
                  </th>
                  <td role="cell" className="bookings-person">{booking.person}</td>
                  <td role="cell" className="bookings-people">
                    {booking.people}
                    <span className="bookings-people-unit"> people</span>
                  </td>
                  <td role="cell" className="bookings-status">
                    <span className="bookings-tag">{STATUS_LABELS[booking.status]}</span>
                  </td>
                  <td role="cell" className="bookings-action">
                    {booking.status !== 'cancelled' && (
                      <button
                        type="button"
                        className="bookings-button"
                        aria-label={`Cancel booking: ${booking.room}, ${timeRange(booking)}, ${booking.person}`}
                        onClick={() => askToCancel(booking)}
                      >
                        Cancel booking
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className={justCancelled ? 'bookings-notice is-shown' : 'bookings-notice'}>
          <p role="status">
            {justCancelled && (
              <>
                <strong>Booking cancelled.</strong> {justCancelled.room}, {timeRange(justCancelled)},{' '}
                {justCancelled.person}
              </>
            )}
          </p>
          {justCancelled && (
            <button
              type="button"
              className="bookings-notice-close"
              onClick={() => {
                focusRoom(justCancelled.id);
                setJustCancelled(null);
              }}
            >
              Dismiss
            </button>
          )}
        </div>
      </main>

      <dialog
        ref={dialogRef}
        className="bookings-dialog"
        aria-labelledby="cancel-title"
        aria-describedby="cancel-details"
        onClose={() => setSelected(null)}
      >
        {selected && (
          <>
            <h2 id="cancel-title">Cancel this booking?</h2>
            <div id="cancel-details">
              <p className="bookings-dialog-booking">
                <strong>
                  {selected.room}, {timeRange(selected)}
                </strong>
                <br />
                {selected.person}, {selected.people} people
              </p>
              <p>The room is given away straight away, so you may not be able to get it back.</p>
            </div>
            <div className="bookings-dialog-actions">
              <button
                type="button"
                className="bookings-button"
                onClick={() => dialogRef.current?.close()}
              >
                Keep booking
              </button>
              <button
                type="button"
                className="bookings-button bookings-button-danger"
                onClick={cancelSelected}
              >
                Cancel booking
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
