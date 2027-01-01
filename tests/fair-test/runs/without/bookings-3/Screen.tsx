import { useEffect, useRef, useState } from "react";
import "./Screen.css";

type Status = "Confirmed" | "Waiting for approval" | "Cancelled";

type Booking = {
  id: number;
  room: string;
  bookedBy: string;
  start: string;
  end: string;
  people: number;
  status: Status;
};

const todaysBookings: Booking[] = [
  { id: 1, room: "Slipway", bookedBy: "Priya Raman", start: "08:30", end: "09:15", people: 6, status: "Confirmed" },
  { id: 2, room: "Boathouse", bookedBy: "Tom Ashworth", start: "09:00", end: "10:30", people: 14, status: "Confirmed" },
  { id: 3, room: "Pier", bookedBy: "Marta Kowalczyk", start: "09:30", end: "10:00", people: 3, status: "Cancelled" },
  { id: 4, room: "Lantern", bookedBy: "Daniel Osei", start: "10:00", end: "11:00", people: 8, status: "Waiting for approval" },
  { id: 5, room: "Slipway", bookedBy: "Aoife Brennan", start: "11:30", end: "12:30", people: 5, status: "Confirmed" },
  { id: 6, room: "Boathouse", bookedBy: "Zoë Lindqvist", start: "13:00", end: "15:00", people: 18, status: "Waiting for approval" },
  { id: 7, room: "Pier", bookedBy: "Yusuf Demir", start: "14:00", end: "14:45", people: 4, status: "Confirmed" },
  { id: 8, room: "Lantern", bookedBy: "Priya Raman", start: "15:30", end: "17:00", people: 10, status: "Confirmed" },
];

const statusClass: Record<Status, string> = {
  Confirmed: "status status-confirmed",
  "Waiting for approval": "status status-waiting",
  Cancelled: "status status-cancelled",
};

// Ignores case and accents, so "zoe" finds "Zoë".
function simplify(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

function timeRange(booking: Booking) {
  return `${booking.start} to ${booking.end}`;
}

export default function Screen() {
  const [bookings, setBookings] = useState(todaysBookings);
  const [search, setSearch] = useState("");
  const [toCancel, setToCancel] = useState<Booking | null>(null);
  const [lastCancelled, setLastCancelled] = useState<Booking | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const cancelledRoomRef = useRef<HTMLTableCellElement>(null);

  const term = simplify(search);
  const visible = bookings.filter(
    (booking) => simplify(booking.room).includes(term) || simplify(booking.bookedBy).includes(term),
  );

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  useEffect(() => {
    if (toCancel) dialogRef.current?.showModal();
  }, [toCancel]);

  // The button that opened the dialog is gone once its booking is cancelled,
  // so keep the keyboard position on that row.
  useEffect(() => {
    if (lastCancelled) cancelledRoomRef.current?.focus();
  }, [lastCancelled]);

  function askToCancel(booking: Booking) {
    setLastCancelled(null);
    setToCancel(booking);
  }

  function cancelBooking() {
    if (!toCancel) return;
    setBookings((current) =>
      current.map((booking) => (booking.id === toCancel.id ? { ...booking, status: "Cancelled" } : booking)),
    );
    setLastCancelled(toCancel);
    dialogRef.current?.close();
  }

  function clearSearch() {
    setSearch("");
    searchRef.current?.focus();
  }

  function dismissMessage() {
    (cancelledRoomRef.current ?? searchRef.current)?.focus();
    setLastCancelled(null);
  }

  return (
    <div className="bookings">
      <title>Room bookings - Harbour</title>

      <header className="top">
        <div className="top-inner">
          <div>
            <h1>Room bookings</h1>
            <p className="date">{today}</p>
          </div>
          <form role="search" className="search" onSubmit={(event) => event.preventDefault()}>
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
          </form>
        </div>
      </header>

      <main className="content">
        <p className="count" role="status">
          {term ? `${visible.length} of ${bookings.length} bookings` : `${bookings.length} bookings`}
        </p>

        {visible.length > 0 ? (
          // The roles look redundant, but some browsers drop table semantics
          // when the phone layout changes the display of these elements.
          <table role="table" aria-label="Today's bookings">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Time</th>
                <th role="columnheader" scope="col">Room</th>
                <th role="columnheader" scope="col">Booked by</th>
                <th role="columnheader" scope="col" className="people">People</th>
                <th role="columnheader" scope="col">Status</th>
                <th role="columnheader" scope="col">
                  <span className="visually-hidden">Cancel</span>
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {visible.map((booking) => (
                <tr role="row" key={booking.id} className={booking.status === "Cancelled" ? "is-cancelled" : undefined}>
                  <td role="cell" className="time">{timeRange(booking)}</td>
                  <th
                    role="rowheader"
                    scope="row"
                    className="room"
                    tabIndex={-1}
                    ref={booking.id === lastCancelled?.id ? cancelledRoomRef : undefined}
                  >
                    {booking.room}
                  </th>
                  <td role="cell" className="person">{booking.bookedBy}</td>
                  <td role="cell" className="people">
                    {booking.people}
                    <span className="unit"> people</span>
                  </td>
                  <td role="cell" className="status-cell">
                    <span className={statusClass[booking.status]}>{booking.status}</span>
                  </td>
                  <td role="cell" className="action">
                    {booking.status !== "Cancelled" && (
                      <button
                        type="button"
                        className="button"
                        aria-label={`Cancel booking for ${booking.room}, ${timeRange(booking)}`}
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
        ) : (
          <div className="empty">
            <h2>No bookings found for “{search.trim()}”</h2>
            <p>Check the spelling, or try the other one: the room or the person who booked it.</p>
            <button type="button" className="button" onClick={clearSearch}>
              Clear search
            </button>
          </div>
        )}

        <div className={lastCancelled ? "message" : undefined}>
          <p role="status">
            {lastCancelled &&
              `Booking cancelled: ${lastCancelled.room}, ${timeRange(lastCancelled)}, ${lastCancelled.bookedBy}.`}
          </p>
          {lastCancelled && (
            <button type="button" className="button" onClick={dismissMessage}>
              Dismiss
            </button>
          )}
        </div>
      </main>

      <dialog
        ref={dialogRef}
        className="confirm"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-text"
        onClose={() => setToCancel(null)}
      >
        {toCancel && (
          <>
            <h2 id="confirm-title">Cancel this booking?</h2>
            <div id="confirm-text">
              <p className="confirm-booking">
                <strong>
                  {toCancel.room}, {timeRange(toCancel)}
                </strong>
                <br />
                {toCancel.bookedBy}, {toCancel.people} people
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
