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
  { id: 'b1', room: 'Lighthouse', bookedBy: 'Priya Nair', start: '08:30', end: '09:30', people: 6, status: 'confirmed' },
  { id: 'b2', room: 'Quayside', bookedBy: 'Tom Ashworth', start: '09:00', end: '10:30', people: 12, status: 'confirmed' },
  { id: 'b3', room: 'Anchor', bookedBy: 'Grace Okafor', start: '10:00', end: '10:30', people: 2, status: 'cancelled' },
  { id: 'b4', room: 'Boathouse', bookedBy: 'Daniel Reyes', start: '11:00', end: '12:00', people: 24, status: 'waiting' },
  { id: 'b5', room: 'Lighthouse', bookedBy: 'Hannah Whitlock', start: '12:30', end: '13:30', people: 8, status: 'confirmed' },
  { id: 'b6', room: 'Jetty', bookedBy: 'Marcus Bell', start: '13:00', end: '14:00', people: 4, status: 'confirmed' },
  { id: 'b7', room: 'Quayside', bookedBy: 'Aisha Rahman', start: '14:00', end: '16:00', people: 15, status: 'waiting' },
  { id: 'b8', room: 'Anchor', bookedBy: 'Priya Nair', start: '15:30', end: '16:00', people: 3, status: 'confirmed' },
];

const times = (booking: Booking) => `${booking.start} to ${booking.end}`;

export default function Screen() {
  const [bookings, setBookings] = useState(todaysBookings);
  const [query, setQuery] = useState('');
  const [resultMessage, setResultMessage] = useState('');
  // Kept apart from confirmOpen, so the words stay in the dialog while it fades out
  const [selected, setSelected] = useState<Booking | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lastCancelled, setLastCancelled] = useState<Booking | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const search = query.trim();
  const matches = bookings.filter((booking) =>
    [booking.room, booking.bookedBy].some((text) =>
      text.toLowerCase().includes(search.toLowerCase()),
    ),
  );
  const matchCount = matches.length;

  // Wait for a pause in typing, so the result isn't announced on every key
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!search) setResultMessage('');
      else if (matchCount === 0) setResultMessage(`No bookings match “${search}”`);
      else setResultMessage(`${matchCount} ${matchCount === 1 ? 'booking' : 'bookings'} found`);
    }, 500);
    return () => clearTimeout(timer);
  }, [search, matchCount]);

  // The button that opened the dialog goes when a booking is cancelled, so focus moves to the result
  useEffect(() => {
    if (lastCancelled) alertRef.current?.focus();
  }, [lastCancelled]);

  function askToCancel(booking: Booking) {
    setSelected(booking);
    setConfirmOpen(true);
  }

  function cancelBooking() {
    if (!selected) return;
    setBookings((current) =>
      current.map((booking) =>
        booking.id === selected.id ? { ...booking, status: 'cancelled' } : booking,
      ),
    );
    setLastCancelled(selected);
    setConfirmOpen(false);
  }

  function clearSearch() {
    setQuery('');
    searchRef.current?.focus();
  }

  return (
    <Container as="main" id="main" className="room-bookings">
      <Stack gap={6}>
        <Stack gap={1}>
          <h1 ref={headingRef} tabIndex={-1}>
            Room bookings
          </h1>
          <p>Today, {today}</p>
        </Stack>

        {lastCancelled && (
          <Alert
            key={lastCancelled.id}
            ref={alertRef}
            tabIndex={-1}
            variant="success"
            title="Booking cancelled"
            onDismiss={() => {
              setLastCancelled(null);
              headingRef.current?.focus();
            }}
          >
            {lastCancelled.room} is now free from {times(lastCancelled)}. It was booked by{' '}
            {lastCancelled.bookedBy}.
          </Alert>
        )}

        <search className="room-bookings__search">
          <TextInput
            ref={searchRef}
            type="search"
            label="Search by room or person"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </search>

        <p role="status" className="pl-visually-hidden">
          {resultMessage}
        </p>

        {matchCount > 0 ? (
          <Table caption="Today’s room bookings" hideCaption>
            <thead>
              <tr>
                <TableHeader>Room</TableHeader>
                <TableHeader>Time</TableHeader>
                <TableHeader>Booked by</TableHeader>
                <TableHeader numeric>People</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Actions</TableHeader>
              </tr>
            </thead>
            <tbody>
              {matches.map((booking) => (
                <tr key={booking.id}>
                  <TableHeader scope="row">{booking.room}</TableHeader>
                  <TableCell className="room-bookings__time">{times(booking)}</TableCell>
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
                          {booking.room}, {times(booking)}
                        </span>
                      </Button>
                    )}
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Stack gap={4} align="start">
            <Stack gap={1}>
              <h2 className="room-bookings__no-results">No bookings match “{search}”</h2>
              <p>Check the spelling, or try another room or person. This only searches today.</p>
            </Stack>
            <Button variant="secondary" onClick={clearSearch}>
              Clear search
            </Button>
          </Stack>
        )}
      </Stack>

      <Dialog
        role="alertdialog"
        size="sm"
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Cancel this booking?"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={() => setConfirmOpen(false)}>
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
              {selected.room}, {times(selected)}, booked by {selected.bookedBy} for{' '}
              {selected.people} people.
            </p>
            <p>The room is given away straight away, so you can’t undo this.</p>
          </Stack>
        )}
      </Dialog>
    </Container>
  );
}
