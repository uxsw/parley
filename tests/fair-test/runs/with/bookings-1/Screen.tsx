import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Button,
  Container,
  Dialog,
  Stack,
  Table,
  TableCell,
  TableHeader,
  TextInput,
} from 'parley';
import './Screen.css';

type Status = 'confirmed' | 'waiting' | 'cancelled';

interface Booking {
  id: string;
  room: string;
  bookedBy: string;
  start: string;
  end: string;
  people: number;
  status: Status;
}

const statusLabels: Record<Status, string> = {
  confirmed: 'Confirmed',
  waiting: 'Waiting for approval',
  cancelled: 'Cancelled',
};

// In order of start time
const todaysBookings: Booking[] = [
  { id: 'b1', room: 'Quayside', bookedBy: 'Priya Nair', start: '09:00', end: '09:45', people: 6, status: 'confirmed' },
  { id: 'b2', room: 'Lantern', bookedBy: 'Tom Ashworth', start: '09:30', end: '10:30', people: 4, status: 'confirmed' },
  { id: 'b3', room: 'Boathouse', bookedBy: 'Siân Hughes', start: '10:00', end: '12:00', people: 18, status: 'waiting' },
  { id: 'b4', room: 'Jetty', bookedBy: 'Marcus Oyelaran', start: '11:00', end: '11:30', people: 2, status: 'cancelled' },
  { id: 'b5', room: 'Quayside', bookedBy: 'Hannah Whitlock', start: '11:30', end: '12:30', people: 8, status: 'confirmed' },
  { id: 'b6', room: 'Slipway', bookedBy: 'Daniel Kowalski', start: '13:00', end: '14:00', people: 5, status: 'confirmed' },
  { id: 'b7', room: 'Boathouse', bookedBy: 'Priya Nair', start: '14:00', end: '16:00', people: 24, status: 'waiting' },
  { id: 'b8', room: 'Lantern', bookedBy: 'Aisha Rahman', start: '15:30', end: '16:15', people: 3, status: 'confirmed' },
];

const timeOf = (booking: Booking) => `${booking.start} to ${booking.end}`;

/** Ignores case and accents, so "sian" finds "Siân". */
const simplify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

export default function Screen() {
  const [bookings, setBookings] = useState(todaysBookings);
  const [query, setQuery] = useState('');
  // Kept after the dialog closes, so its words stay put while it fades out
  const [selected, setSelected] = useState<Booking | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [lastCancelled, setLastCancelled] = useState<Booking | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const search = simplify(query);
  const matches = bookings.filter(
    ({ room, bookedBy }) => simplify(room).includes(search) || simplify(bookedBy).includes(search),
  );

  let summary = `${bookings.length} bookings`;
  if (search && matches.length > 0) summary = `${matches.length} of ${bookings.length} bookings`;
  if (matches.length === 0) summary = `No bookings match “${query.trim()}”`;

  // Announced once typing pauses, not on every key
  const [announcement, setAnnouncement] = useState(summary);
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(summary), 500);
    return () => clearTimeout(timer);
  }, [summary]);

  // The button that opened the dialog has gone, so focus moves to the message, which reads it out
  useEffect(() => {
    if (lastCancelled) alertRef.current?.focus();
  }, [lastCancelled]);

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  function askToCancel(booking: Booking) {
    setSelected(booking);
    setConfirming(true);
  }

  function cancelBooking() {
    if (!selected) return;
    setBookings((current) =>
      current.map((booking) =>
        booking.id === selected.id ? { ...booking, status: 'cancelled' } : booking,
      ),
    );
    setLastCancelled(selected);
    setConfirming(false);
  }

  function clearSearch() {
    setQuery('');
    searchRef.current?.focus();
  }

  return (
    <Container as="main" className="room-bookings">
      <Stack gap={6}>
        <Stack gap={1}>
          <h1 ref={headingRef} tabIndex={-1}>
            Room bookings
          </h1>
          <p>Today, {today}</p>
        </Stack>

        {lastCancelled && (
          <Alert
            ref={alertRef}
            tabIndex={-1}
            variant="success"
            title="Booking cancelled"
            onDismiss={() => {
              setLastCancelled(null);
              headingRef.current?.focus();
            }}
          >
            {lastCancelled.bookedBy} no longer has {lastCancelled.room} from{' '}
            {timeOf(lastCancelled)}.
          </Alert>
        )}

        <search className="room-bookings__search">
          <TextInput
            ref={searchRef}
            label="Search bookings"
            hint="Enter a room or the person who booked"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </search>

        <p role="status" className="pl-visually-hidden">
          {announcement}
        </p>

        {matches.length > 0 ? (
          <Stack gap={3}>
            <p>{summary}</p>
            <Table caption="Today’s room bookings" hideCaption>
              <thead>
                <tr>
                  <TableHeader>Room</TableHeader>
                  <TableHeader>Time</TableHeader>
                  <TableHeader>Booked by</TableHeader>
                  <TableHeader numeric>People</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader>
                    <span className="pl-visually-hidden">Actions</span>
                  </TableHeader>
                </tr>
              </thead>
              <tbody>
                {matches.map((booking) => (
                  <tr key={booking.id}>
                    <TableHeader scope="row">{booking.room}</TableHeader>
                    <TableCell className="room-bookings__time">{timeOf(booking)}</TableCell>
                    <TableCell>{booking.bookedBy}</TableCell>
                    <TableCell numeric>{booking.people}</TableCell>
                    <TableCell>
                      <span
                        className={`room-bookings__status room-bookings__status--${booking.status}`}
                      >
                        {statusLabels[booking.status]}
                      </span>
                    </TableCell>
                    <TableCell>
                      {booking.status !== 'cancelled' && (
                        <Button size="sm" variant="tertiary" onClick={() => askToCancel(booking)}>
                          Cancel
                          <span className="pl-visually-hidden">
                            {' '}
                            {booking.room}, {timeOf(booking)}
                          </span>
                        </Button>
                      )}
                    </TableCell>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Stack>
        ) : (
          <Stack gap={3} align="start">
            <h2 className="room-bookings__no-match">{summary}</h2>
            <p>Check the spelling, or try just part of the name.</p>
            <Button variant="secondary" onClick={clearSearch}>
              Clear search
            </Button>
          </Stack>
        )}
      </Stack>

      <Dialog
        role="alertdialog"
        size="sm"
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Cancel this booking?"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={() => setConfirming(false)}>
              Keep booking
            </Button>
            <Button variant="danger" onClick={cancelBooking}>
              Cancel booking
            </Button>
          </>
        }
      >
        {selected && (
          <Stack gap={3}>
            <p>
              {selected.room}, {timeOf(selected)}, booked by {selected.bookedBy} for{' '}
              {selected.people} people.
            </p>
            <p>The room is given away straight away, so you can’t undo this.</p>
          </Stack>
        )}
      </Dialog>
    </Container>
  );
}
