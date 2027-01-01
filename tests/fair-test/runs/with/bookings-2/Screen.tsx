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

const todaysBookings: Booking[] = [
  { id: 'b1', room: 'Cromarty', bookedBy: 'Tomasz Zieliński', start: '08:30', end: '09:15', people: 4, status: 'confirmed' },
  { id: 'b2', room: 'Fastnet', bookedBy: 'Priya Nair', start: '09:00', end: '10:30', people: 12, status: 'confirmed' },
  { id: 'b3', room: 'Lundy', bookedBy: 'Gareth Pugh', start: '10:00', end: '11:00', people: 3, status: 'waiting' },
  { id: 'b4', room: 'Cromarty', bookedBy: 'Amara Okafor', start: '11:00', end: '12:00', people: 5, status: 'cancelled' },
  { id: 'b5', room: 'Viking', bookedBy: 'Zoë Lindqvist', start: '11:30', end: '12:30', people: 8, status: 'confirmed' },
  { id: 'b6', room: 'Fastnet', bookedBy: 'Hamish Reid', start: '13:00', end: '14:00', people: 14, status: 'waiting' },
  { id: 'b7', room: 'Dogger', bookedBy: 'Mei-Ling Chan', start: '14:00', end: '15:30', people: 6, status: 'confirmed' },
  { id: 'b8', room: 'Viking', bookedBy: 'Priya Nair', start: '15:00', end: '17:00', people: 10, status: 'confirmed' },
];

const timeOf = (booking: Booking) => `${booking.start} to ${booking.end}`;

// Ignores case and accents, so "zoe" finds Zoë.
const simplify = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

function findBookings(bookings: Booking[], search: string) {
  const words = simplify(search).split(/\s+/).filter(Boolean);
  return bookings.filter((booking) => {
    const text = simplify(`${booking.room} ${booking.bookedBy}`);
    return words.every((word) => text.includes(word));
  });
}

export default function Screen() {
  const [bookings, setBookings] = useState(todaysBookings);
  const [search, setSearch] = useState('');
  const [announcement, setAnnouncement] = useState('');
  // Kept after the dialog closes, so its words stay put while it fades.
  const [selected, setSelected] = useState<Booking | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [justCancelled, setJustCancelled] = useState<Booking | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const query = search.trim();
  const found = findBookings(bookings, query);

  let resultMessage = '';
  if (query) {
    if (found.length === 0) resultMessage = `No bookings match “${query}”`;
    else resultMessage = found.length === 1 ? '1 booking found' : `${found.length} bookings found`;
  }

  // Wait for a pause in typing, so the result isn't announced on every key.
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(resultMessage), 500);
    return () => clearTimeout(timer);
  }, [resultMessage]);

  // The button that opened the dialog has gone, so focus moves to the message that says it worked.
  useEffect(() => {
    if (justCancelled) alertRef.current?.focus();
  }, [justCancelled]);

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
    setConfirming(false);
    setJustCancelled(selected);
  }

  function showAll() {
    setSearch('');
    searchRef.current?.focus();
  }

  return (
    <Container as="main" className="room-bookings">
      <Stack gap={6}>
        <h1 ref={headingRef} tabIndex={-1}>
          Room bookings
        </h1>

        {justCancelled && (
          <Alert
            key={justCancelled.id}
            ref={alertRef}
            tabIndex={-1}
            variant="success"
            title="Booking cancelled"
            onDismiss={() => {
              setJustCancelled(null);
              headingRef.current?.focus();
            }}
          >
            {justCancelled.bookedBy}’s booking is cancelled. {justCancelled.room} is now free from{' '}
            {timeOf(justCancelled)}.
          </Alert>
        )}

        <search className="room-bookings__search">
          <TextInput
            ref={searchRef}
            label="Search bookings by room or person"
            type="search"
            autoComplete="off"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </search>

        <p role="status" className="pl-visually-hidden">
          {announcement}
        </p>

        {found.length > 0 ? (
          <Table caption={`Bookings for today, ${today}`}>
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
              {found.map((booking) => (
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
                          {` ${booking.room}, ${timeOf(booking)}`}
                        </span>
                      </Button>
                    )}
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Stack gap={4}>
            <Stack gap={2}>
              <h2 className="room-bookings__no-results">No bookings match “{query}”</h2>
              <p>Check the spelling, or try another room or name.</p>
            </Stack>
            <Stack direction="row" gap={3}>
              <Button variant="secondary" onClick={showAll}>
                Show all bookings
              </Button>
            </Stack>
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
