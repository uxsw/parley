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
  TextInput,
  Textarea,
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

type CheckedField = Exclude<keyof Claim, 'notes'>;
type Errors = Partial<Record<CheckedField, string>>;

const SEND_TIME = 2000;

const emptyClaim: Claim = {
  purpose: '',
  category: '',
  amount: '',
  date: '',
  payment: '',
  notes: '',
  receipt: false,
};

// In the order they appear on the page, so the first error listed is the first one people reach.
const checkedFields: CheckedField[] = [
  'purpose',
  'category',
  'amount',
  'date',
  'payment',
  'receipt',
];

const categories = [
  { value: 'travel', label: 'Travel' },
  { value: 'meals', label: 'Meals' },
  { value: 'equipment', label: 'Equipment' },
  { value: 'training', label: 'Training' },
];

const payments = [
  { value: 'own', label: 'My own money' },
  { value: 'company', label: 'Company card' },
];

const fieldId = (field: CheckedField) => `claim-${field}`;

/** Today where the person is, as YYYY-MM-DD. toISOString would give the date in UTC. */
function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Accepts "24.5", "£24.50" and "1,200". Anything unclear, such as "24,50", is undefined. */
function parseAmount(text: string) {
  const tidy = text.replace(/[£\s]/g, '');
  if (!/^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(tidy)) return undefined;
  return Number(tidy.replace(/,/g, ''));
}

function formatAmount(text: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(
    parseAmount(text) ?? 0,
  );
}

function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function labelFor(options: { value: string; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label;
}

/** What is wrong with an answer and how to fix it, or undefined when it's right. */
function findError(field: CheckedField, claim: Claim, dateUnfinished: boolean) {
  switch (field) {
    case 'purpose':
      return claim.purpose.trim() ? undefined : 'Enter what the expense was for';
    case 'category':
      return claim.category ? undefined : 'Choose a category';
    case 'amount': {
      if (!claim.amount.trim()) return 'Enter the amount';
      const amount = parseAmount(claim.amount);
      if (amount === undefined) return 'Enter the amount as pounds and pence, like 24.50';
      return amount > 0 ? undefined : 'Enter an amount more than £0';
    }
    case 'date':
      if (dateUnfinished) return 'Enter a real date, with a day, month and year';
      if (!claim.date) return 'Enter the date you paid';
      if (claim.date < '1900') return 'Enter the year in full, with 4 numbers';
      return claim.date > today() ? 'Enter today’s date or an earlier one' : undefined;
    case 'payment':
      return claim.payment ? undefined : 'Choose how you paid';
    case 'receipt':
      return claim.receipt ? undefined : 'Tick the box to confirm you have the receipt';
  }
}

export default function Screen() {
  const [status, setStatus] = useState<Status>('editing');
  const [claim, setClaim] = useState(emptyClaim);
  const [errors, setErrors] = useState<Errors>({});
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  const sending = status === 'sending';
  const finished = status === 'sent' || status === 'cancelled';
  const fieldsWithErrors = checkedFields.filter((field) => errors[field]);

  // Pretends to send the claim. Replace with the real request.
  useEffect(() => {
    if (!sending) return;
    const timer = setTimeout(() => setStatus('sent'), SEND_TIME);
    return () => clearTimeout(timer);
  }, [sending]);

  // The result replaces the form, and the focused button goes with it.
  useEffect(() => {
    if (finished) resultRef.current?.focus();
  }, [finished]);

  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus();
  }, [failedAttempts]);

  // A half-typed date has an empty value, so only the input itself knows about it.
  const dateUnfinished = () => dateRef.current?.validity.badInput ?? false;

  function change(answer: Partial<Claim>) {
    const next = { ...claim, ...answer };
    setClaim(next);
    // Clears errors that are now fixed. New ones wait until people leave the field or send.
    setErrors((current) => {
      const remaining = { ...current };
      for (const field of checkedFields) {
        if (field in answer && !findError(field, next, dateUnfinished())) delete remaining[field];
      }
      return remaining;
    });
  }

  function checkOnLeaving(field: 'amount' | 'date') {
    const unfinished = field === 'date' && dateUnfinished();
    if (!claim[field].trim() && !unfinished) return;
    setErrors((current) => ({ ...current, [field]: findError(field, claim, unfinished) }));
  }

  function goToField(event: MouseEvent, field: CheckedField) {
    const target = document.getElementById(fieldId(field));
    if (!target) return;
    event.preventDefault();
    // Scrolls to the whole field, so its label and error can be seen and not just the input.
    target.scrollIntoView({ block: 'center' });
    target.querySelector('input')?.focus({ preventScroll: true });
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const found: Errors = {};
    for (const field of checkedFields) {
      const error = findError(field, claim, dateUnfinished());
      if (error) found[field] = error;
    }
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setFailedAttempts((count) => count + 1);
      return;
    }

    // The fields can't be used while sending, so keep focus on the button if Enter was pressed in one.
    (event.nativeEvent as SubmitEvent).submitter?.focus();
    setStatus('sending');
  }

  function reset() {
    setClaim(emptyClaim);
    setErrors({});
    setFailedAttempts(0);
  }

  function cancel() {
    if (sending) return;
    const started =
      dateUnfinished() || Object.values(claim).some((answer) => answer !== '' && answer !== false);
    if (started) setConfirmingCancel(true);
    else setStatus('cancelled');
  }

  function discard() {
    setConfirmingCancel(false);
    reset();
    setStatus('cancelled');
  }

  function startAgain() {
    reset();
    setStatus('editing');
    headingRef.current?.focus();
  }

  return (
    <Container as="main" id="main">
      <div className="claim">
        <Stack gap={3}>
          <h1 ref={headingRef} tabIndex={-1}>
            Claim an expense
          </h1>
          {!finished && (
            <p>Have your receipt with you. We need an answer to everything except the notes.</p>
          )}
        </Stack>

        <div className="claim__content">
          {!finished && (
            <form noValidate onSubmit={send}>
              <Stack gap={8}>
                {failedAttempts > 0 && fieldsWithErrors.length > 0 && (
                  <Alert
                    ref={summaryRef}
                    variant="danger"
                    title="There is a problem"
                    headingLevel={2}
                    tabIndex={-1}
                  >
                    <Stack as="ul" gap={2}>
                      {fieldsWithErrors.map((field) => (
                        <li key={field}>
                          <Link
                            href={`#${fieldId(field)}`}
                            onClick={(event) => goToField(event, field)}
                          >
                            {errors[field]}
                          </Link>
                        </li>
                      ))}
                    </Stack>
                  </Alert>
                )}

                <Stack gap={6} inert={sending}>
                  <div id={fieldId('purpose')}>
                    <TextInput
                      label="What was it for?"
                      hint="For example, train to Leeds for a client meeting"
                      name="purpose"
                      required
                      value={claim.purpose}
                      error={errors.purpose}
                      onChange={(event) => change({ purpose: event.target.value })}
                    />
                  </div>

                  <div id={fieldId('category')}>
                    <RadioGroup
                      legend="Category"
                      name="category"
                      required
                      options={categories}
                      value={claim.category}
                      error={errors.category}
                      onValueChange={(category) => change({ category })}
                    />
                  </div>

                  <div id={fieldId('amount')} className="claim__short-field">
                    <TextInput
                      label="Amount in pounds (£)"
                      hint="For example, 24.50"
                      name="amount"
                      inputMode="decimal"
                      autoComplete="off"
                      required
                      value={claim.amount}
                      error={errors.amount}
                      onChange={(event) => change({ amount: event.target.value })}
                      onBlur={() => checkOnLeaving('amount')}
                    />
                  </div>

                  <div id={fieldId('date')} className="claim__short-field">
                    <Field label="Date you paid" error={errors.date}>
                      {(control) => (
                        <input
                          ref={dateRef}
                          type="date"
                          name="date"
                          className="pl-text-input"
                          required
                          max={today()}
                          value={claim.date}
                          onChange={(event) => change({ date: event.target.value })}
                          onBlur={() => checkOnLeaving('date')}
                          {...control}
                        />
                      )}
                    </Field>
                  </div>

                  <div id={fieldId('payment')}>
                    <RadioGroup
                      legend="How did you pay?"
                      name="payment"
                      required
                      inline
                      options={payments}
                      value={claim.payment}
                      error={errors.payment}
                      onValueChange={(payment) => change({ payment })}
                    />
                  </div>

                  <Textarea
                    label="Notes (optional)"
                    hint="Anything else that helps explain the claim"
                    name="notes"
                    rows={3}
                    value={claim.notes}
                    onChange={(event) => change({ notes: event.target.value })}
                  />

                  <div id={fieldId('receipt')}>
                    <Checkbox
                      label="I have the receipt for this expense"
                      name="receipt"
                      required
                      checked={claim.receipt}
                      error={errors.receipt}
                      onChange={(event) => change({ receipt: event.target.checked })}
                    />
                  </div>
                </Stack>

                <Stack direction="row" gap={3}>
                  <Button type="submit" size="lg" loading={sending} loadingLabel="Sending your claim">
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

          {status === 'sent' && (
            <Stack gap={8}>
              <Alert
                ref={resultRef}
                variant="success"
                title="Claim sent"
                headingLevel={2}
                tabIndex={-1}
              >
                We have your claim for {formatAmount(claim.amount)}.
              </Alert>

              <Stack as="section" gap={3} aria-labelledby="claim-sent-heading">
                <h2 id="claim-sent-heading">What you sent</h2>
                <dl className="claim__answers">
                  <div>
                    <dt>What it was for</dt>
                    <dd>{claim.purpose.trim()}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{labelFor(categories, claim.category)}</dd>
                  </div>
                  <div>
                    <dt>Amount</dt>
                    <dd>{formatAmount(claim.amount)}</dd>
                  </div>
                  <div>
                    <dt>Date you paid</dt>
                    <dd>{formatDate(claim.date)}</dd>
                  </div>
                  <div>
                    <dt>How you paid</dt>
                    <dd>{labelFor(payments, claim.payment)}</dd>
                  </div>
                  {claim.notes.trim() && (
                    <div>
                      <dt>Notes</dt>
                      <dd>{claim.notes.trim()}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Receipt</dt>
                    <dd>You confirmed you have it</dd>
                  </div>
                </dl>
              </Stack>

              <Stack direction="row" gap={3}>
                <Button type="button" variant="secondary" size="lg" onClick={startAgain}>
                  Claim another expense
                </Button>
              </Stack>
            </Stack>
          )}

          {status === 'cancelled' && (
            <Alert
              ref={resultRef}
              title="Claim cancelled"
              headingLevel={2}
              tabIndex={-1}
              action={
                <Button type="button" variant="secondary" size="sm" onClick={startAgain}>
                  Start a new claim
                </Button>
              }
            >
              Nothing was sent.
            </Alert>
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
            <Button
              type="button"
              variant="secondary"
              autoFocus
              onClick={() => setConfirmingCancel(false)}
            >
              Keep editing
            </Button>
            <Button type="button" variant="danger" onClick={discard}>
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
