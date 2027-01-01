import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  Container,
  Dialog,
  Field,
  Link,
  RadioGroup,
  Stack,
  Textarea,
  TextInput,
} from 'parley';
import './Screen.css';

type Status = 'editing' | 'sending' | 'sent' | 'cancelled';

interface Claim {
  purpose: string;
  category: string;
  amount: string;
  date: string;
  payment: string;
  notes: string;
  receipt: boolean;
}

// The answers that are checked, in the order they appear on the page.
const CHECKED = ['purpose', 'category', 'amount', 'date', 'payment', 'receipt'] as const;
type CheckedName = (typeof CHECKED)[number];
type Errors = Partial<Record<CheckedName, string>>;

const EMPTY: Claim = {
  purpose: '',
  category: '',
  amount: '',
  date: '',
  payment: '',
  notes: '',
  receipt: false,
};

const CATEGORIES = ['Travel', 'Meals', 'Equipment', 'Training'].map((name) => ({
  value: name.toLowerCase(),
  label: name,
}));

const PAYMENTS = [
  { value: 'own', label: 'My own money' },
  { value: 'card', label: 'Company card' },
];

const SEND_TIME = 2000;

/** Today where the person is, as a date input writes it: 2027-01-31. */
function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** The amount as a number, or NaN. Allows a pound sign, spaces, and commas between thousands. */
function toPounds(amount: string) {
  const tidy = amount.replace(/[£\s]/g, '');
  return /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(tidy)
    ? Number(tidy.replace(/,/g, ''))
    : Number.NaN;
}

function checkAmount(amount: string) {
  if (!amount.trim()) return 'Enter the amount in pounds';
  const pounds = toPounds(amount);
  if (Number.isNaN(pounds)) return 'Enter the amount in pounds and pence, such as 24.50';
  if (pounds === 0) return 'Enter an amount that is more than £0';
  return undefined;
}

function checkDate(date: string) {
  if (!date) return 'Enter the day, month and year you paid';
  if (Number(date.split('-')[0]) < 2000) {
    return `Enter the year in full, such as ${new Date().getFullYear()}`;
  }
  if (date > today()) return 'Enter a date that is today or earlier';
  return undefined;
}

function findError(name: CheckedName, claim: Claim): string | undefined {
  switch (name) {
    case 'purpose':
      return claim.purpose.trim() ? undefined : 'Enter what the expense was for';
    case 'category':
      return claim.category ? undefined : 'Choose a category';
    case 'amount':
      return checkAmount(claim.amount);
    case 'date':
      return checkDate(claim.date);
    case 'payment':
      return claim.payment ? undefined : 'Choose how you paid';
    case 'receipt':
      return claim.receipt ? undefined : 'Tick the box to confirm you have the receipt';
  }
}

function describe(claim: Claim) {
  const amount = toPounds(claim.amount).toLocaleString('en-GB', {
    style: 'currency',
    currency: 'GBP',
  });
  const date = new Date(`${claim.date}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const payment = claim.payment === 'own' ? 'your own money' : 'a company card';
  return `${amount} for “${claim.purpose.trim()}”, paid on ${date} with ${payment}.`;
}

export default function Screen() {
  const [status, setStatus] = useState<Status>('editing');
  const [claim, setClaim] = useState<Claim>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [failedSends, setFailedSends] = useState(0);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const heading = useRef<HTMLHeadingElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const outcome = useRef<HTMLDivElement>(null);
  const inputs = useRef<Partial<Record<CheckedName, HTMLInputElement | null>>>({});

  const sending = status === 'sending';
  const problems = CHECKED.filter((name) => errors[name]);

  // Stands in for the request that would send the claim.
  useEffect(() => {
    if (!sending) return undefined;
    const timer = setTimeout(() => setStatus('sent'), SEND_TIME);
    return () => clearTimeout(timer);
  }, [sending]);

  useEffect(() => {
    if (failedSends > 0) summary.current?.focus();
  }, [failedSends]);

  // The outcome replaces the form, and the focused button goes with it.
  useEffect(() => {
    if (status === 'sent' || status === 'cancelled') outcome.current?.focus();
  }, [status]);

  function update(changes: Partial<Claim>) {
    // What is on the page while it sends is what gets sent.
    if (sending) return;
    const next = { ...claim, ...changes };
    setClaim(next);
    // An error goes as soon as the answer is right, but never changes its words mid-typing.
    setErrors((shown) => {
      const left = { ...shown };
      for (const name of CHECKED) {
        if (!findError(name, next)) delete left[name];
      }
      return left;
    });
  }

  function checkOnLeaving(name: 'purpose' | 'amount' | 'date') {
    if (!claim[name] && !errors[name]) return;
    setErrors((shown) => ({ ...shown, [name]: findError(name, claim) }));
  }

  function send(event: FormEvent) {
    event.preventDefault();
    if (sending) return;

    const found: Errors = {};
    for (const name of CHECKED) {
      const error = findError(name, claim);
      if (error) found[name] = error;
    }
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setFailedSends((count) => count + 1);
    } else {
      setStatus('sending');
    }
  }

  function goToProblem(event: MouseEvent, name: CheckedName) {
    event.preventDefault();
    // Scroll to the whole question, so its label is in view as well as the control.
    document.getElementById(`claim-${name}`)?.scrollIntoView({ block: 'start' });
    inputs.current[name]?.focus({ preventScroll: true });
  }

  function clear(nextStatus: Status) {
    setClaim(EMPTY);
    setErrors({});
    setFailedSends(0);
    setConfirmingCancel(false);
    setStatus(nextStatus);
  }

  function cancel() {
    if (sending) return;
    const started = Object.values(claim).some(Boolean);
    if (started) {
      setConfirmingCancel(true);
    } else {
      clear('cancelled');
    }
  }

  function startAgain() {
    clear('editing');
    heading.current?.focus();
  }

  return (
    <Container as="main" id="main">
      <div className="claim">
        <Stack gap={2}>
          <h1 ref={heading} tabIndex={-1}>
            Claim an expense
          </h1>
          {(status === 'editing' || sending) && <p>You’ll need your receipt.</p>}
        </Stack>

        <div className="claim__task">
          {status === 'sent' && (
            <Stack gap={6}>
              <Alert
                ref={outcome}
                variant="success"
                title="Claim sent"
                headingLevel={2}
                tabIndex={-1}
              >
                <p className="claim__sent">{describe(claim)}</p>
              </Alert>
              <Stack direction="row" gap={3}>
                <Button size="lg" onClick={startAgain}>
                  Claim another expense
                </Button>
              </Stack>
            </Stack>
          )}

          {status === 'cancelled' && (
            <Stack gap={6}>
              <Alert ref={outcome} title="Claim cancelled" headingLevel={2} tabIndex={-1}>
                Nothing was sent.
              </Alert>
              <Stack direction="row" gap={3}>
                <Button size="lg" onClick={startAgain}>
                  Start a new claim
                </Button>
              </Stack>
            </Stack>
          )}

          {(status === 'editing' || sending) && (
            <form noValidate onSubmit={send}>
              <Stack gap={6}>
                {failedSends > 0 && problems.length > 0 && (
                  <Alert
                    ref={summary}
                    variant="danger"
                    title="There is a problem"
                    headingLevel={2}
                    tabIndex={-1}
                  >
                    <Stack as="ul" gap={2}>
                      {problems.map((name) => (
                        <li key={name}>
                          <Link
                            href={`#claim-${name}`}
                            onClick={(event: MouseEvent) => goToProblem(event, name)}
                          >
                            {errors[name]}
                          </Link>
                        </li>
                      ))}
                    </Stack>
                  </Alert>
                )}

                <div id="claim-purpose" className="claim__question">
                  <TextInput
                    ref={(input) => {
                      inputs.current.purpose = input;
                    }}
                    label="What was it for?"
                    hint="For example, train to Leeds for a client visit"
                    name="purpose"
                    required
                    value={claim.purpose}
                    error={errors.purpose}
                    onChange={(event) => update({ purpose: event.target.value })}
                    onBlur={() => checkOnLeaving('purpose')}
                  />
                </div>

                <div id="claim-category" className="claim__question">
                  <RadioGroup
                    ref={(input) => {
                      inputs.current.category = input;
                    }}
                    legend="Category"
                    name="category"
                    required
                    options={CATEGORIES}
                    value={claim.category}
                    error={errors.category}
                    onValueChange={(category) => update({ category })}
                  />
                </div>

                <div id="claim-amount" className="claim__question claim__question--short">
                  <TextInput
                    ref={(input) => {
                      inputs.current.amount = input;
                    }}
                    label="Amount in pounds (£)"
                    hint="For example, 24.50"
                    name="amount"
                    inputMode="decimal"
                    autoComplete="off"
                    required
                    value={claim.amount}
                    error={errors.amount}
                    onChange={(event) => update({ amount: event.target.value })}
                    onBlur={() => checkOnLeaving('amount')}
                  />
                </div>

                <div id="claim-date" className="claim__question claim__question--short">
                  <Field label="Date you paid" error={errors.date}>
                    {(control) => (
                      <input
                        {...control}
                        ref={(input) => {
                          inputs.current.date = input;
                        }}
                        className="pl-text-input"
                        type="date"
                        name="date"
                        max={today()}
                        required
                        value={claim.date}
                        onChange={(event) => update({ date: event.target.value })}
                        onBlur={() => checkOnLeaving('date')}
                      />
                    )}
                  </Field>
                </div>

                <div id="claim-payment" className="claim__question">
                  <RadioGroup
                    ref={(input) => {
                      inputs.current.payment = input;
                    }}
                    legend="How did you pay?"
                    name="payment"
                    required
                    options={PAYMENTS}
                    value={claim.payment}
                    error={errors.payment}
                    onValueChange={(payment) => update({ payment })}
                  />
                </div>

                <Textarea
                  label="Notes (optional)"
                  name="notes"
                  rows={3}
                  value={claim.notes}
                  onChange={(event) => update({ notes: event.target.value })}
                />

                <div id="claim-receipt" className="claim__question">
                  <Checkbox
                    ref={(input) => {
                      inputs.current.receipt = input;
                    }}
                    label="I have the receipt for this expense"
                    name="receipt"
                    required
                    checked={claim.receipt}
                    error={errors.receipt}
                    onChange={(event) => update({ receipt: event.target.checked })}
                  />
                </div>

                <Stack direction="row" gap={3}>
                  <Button
                    type="submit"
                    size="lg"
                    loading={sending}
                    loadingLabel="Sending your claim"
                  >
                    Send claim
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    aria-disabled={sending || undefined}
                    onClick={cancel}
                  >
                    Cancel
                  </Button>
                </Stack>
              </Stack>
            </form>
          )}
        </div>
      </div>

      <Dialog
        role="alertdialog"
        size="sm"
        open={confirmingCancel}
        onClose={() => setConfirmingCancel(false)}
        title="Discard this claim?"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={() => setConfirmingCancel(false)}>
              Keep editing
            </Button>
            <Button variant="danger" onClick={() => clear('cancelled')}>
              Discard claim
            </Button>
          </>
        }
      >
        <p>You’ll lose what you’ve entered. Nothing has been sent.</p>
      </Dialog>
    </Container>
  );
}
