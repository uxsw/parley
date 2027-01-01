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

type Stage = 'editing' | 'sending' | 'sent' | 'cancelled';

interface Claim {
  purpose: string;
  category: string;
  amount: string;
  date: string;
  paidWith: string;
  notes: string;
  receipt: boolean;
}

type CheckedField = Exclude<keyof Claim, 'notes'>;
type Errors = Partial<Record<CheckedField, string>>;

const SENDING_TIME = 2000;

const emptyClaim: Claim = {
  purpose: '',
  category: '',
  amount: '',
  date: '',
  paidWith: '',
  notes: '',
  receipt: false,
};

// In the order they appear on the page, so the first problem listed is the first one reached
const checkedFields: CheckedField[] = [
  'purpose',
  'category',
  'amount',
  'date',
  'paidWith',
  'receipt',
];

const categories = [
  { value: 'travel', label: 'Travel' },
  { value: 'meals', label: 'Meals' },
  { value: 'equipment', label: 'Equipment' },
  { value: 'training', label: 'Training' },
];

const paymentMethods = [
  { value: 'own', label: 'My own money' },
  { value: 'company', label: 'Company card' },
];

const labelFor = (options: { value: string; label: string }[], value: string) =>
  options.find((option) => option.value === value)?.label;

/** Pounds as a number, or undefined. Commas only count between thousands, so "24,50" isn't read as 2,450. */
function parseAmount(text: string) {
  const tidy = text.replace(/[£\s]/g, '');
  const isAmount = /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(tidy);
  return isAmount ? Number(tidy.replace(/,/g, '')) : undefined;
}

const formatAmount = (text: string) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(
    parseAmount(text) ?? 0,
  );

const formatDate = (date: string) =>
  new Date(`${date}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

/** Today where the person is, as the date input writes it. */
function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function findError(field: CheckedField, claim: Claim, dateIsPartial: boolean) {
  switch (field) {
    case 'purpose':
      return claim.purpose.trim() ? undefined : 'Enter what the expense was for';
    case 'category':
      return claim.category ? undefined : 'Choose a category';
    case 'amount': {
      if (!claim.amount.trim()) return 'Enter the amount in pounds';
      const amount = parseAmount(claim.amount);
      if (amount === undefined) return 'Enter the amount as pounds and pence, like 24.50';
      return amount > 0 ? undefined : 'Enter an amount that’s more than £0';
    }
    case 'date':
      if (dateIsPartial) return 'Enter a real date, with a day, month and year';
      if (!claim.date) return 'Enter the date you paid';
      if (claim.date < '1900') return 'Enter all four digits of the year you paid';
      return claim.date > today() ? 'Enter a date that’s today or earlier' : undefined;
    case 'paidWith':
      return claim.paidWith ? undefined : 'Choose how you paid';
    case 'receipt':
      return claim.receipt ? undefined : 'Tick the box to confirm you have the receipt';
  }
}

export default function Screen() {
  const [stage, setStage] = useState<Stage>('editing');
  const [claim, setClaim] = useState<Claim>(emptyClaim);
  const [errors, setErrors] = useState<Errors>({});
  const [reported, setReported] = useState<CheckedField[]>([]);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const heading = useRef<HTMLHeadingElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const outcome = useRef<HTMLDivElement>(null);
  const dateInput = useRef<HTMLInputElement | null>(null);
  const controls = useRef<Partial<Record<CheckedField, HTMLInputElement | null>>>({});
  const previousStage = useRef<Stage>(stage);
  const pressingButton = useRef(false);

  const sending = stage === 'sending';
  const problems = reported.filter((field) => errors[field]);

  useEffect(() => {
    if (!sending) return;
    // Stands in for the real request
    const timer = setTimeout(() => setStage('sent'), SENDING_TIME);
    return () => clearTimeout(timer);
  }, [sending]);

  // The button that was pressed goes when the form does, so focus moves to what replaced it
  useEffect(() => {
    if (previousStage.current === stage) return;
    previousStage.current = stage;
    if (stage === 'sent' || stage === 'cancelled') outcome.current?.focus();
    if (stage === 'editing') heading.current?.focus();
  }, [stage]);

  useEffect(() => {
    if (failedAttempts > 0) summary.current?.focus();
  }, [failedAttempts]);

  const check = (field: CheckedField, values: Claim) =>
    findError(field, values, dateInput.current?.validity.badInput ?? false);

  function update<Name extends keyof Claim>(name: Name, value: Claim[Name]) {
    if (sending) return;
    const next = { ...claim, [name]: value };
    setClaim(next);
    // Clear an error as soon as it's fixed, but never add one while someone is typing
    if (name !== 'notes') {
      const field = name as CheckedField;
      if (errors[field] && !check(field, next)) setErrors({ ...errors, [field]: undefined });
    }
  }

  function checkOnLeaving(field: 'amount' | 'date') {
    // A new message would move the button away from the pointer before the press finishes
    if (pressingButton.current) {
      pressingButton.current = false;
      return;
    }
    const partial = field === 'date' && dateInput.current?.validity.badInput;
    if (claim[field] || errors[field] || partial) {
      setErrors({ ...errors, [field]: check(field, claim) });
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    pressingButton.current = false;
    if (sending) return;

    const found: Errors = {};
    for (const field of checkedFields) found[field] = check(field, claim);
    const failed = checkedFields.filter((field) => found[field]);
    setErrors(found);
    setReported(failed);

    if (failed.length > 0) setFailedAttempts((count) => count + 1);
    else setStage('sending');
  }

  function goToProblem(event: MouseEvent<HTMLAnchorElement>, field: CheckedField) {
    event.preventDefault();
    const control = controls.current[field];
    control?.focus({ preventScroll: true });
    // Bring the label and message into view too, not only the control
    control
      ?.closest('.pl-fieldset, .pl-field, .pl-checkbox')
      ?.scrollIntoView({ block: 'center' });
  }

  function cancel() {
    pressingButton.current = false;
    if (sending) return;
    const hasAnswers =
      Object.values(claim).some(Boolean) || dateInput.current?.validity.badInput;
    if (hasAnswers) setConfirmingCancel(true);
    else setStage('cancelled');
  }

  function discard() {
    setConfirmingCancel(false);
    setStage('cancelled');
  }

  function startAgain() {
    setClaim(emptyClaim);
    setErrors({});
    setReported([]);
    setStage('editing');
  }

  return (
    <>
      <header className="claim-header">
        <Container>
          <p>Harbour</p>
        </Container>
      </header>

      <Container as="main" id="main" className="claim-page">
        <div className="claim-layout">
          <Stack gap={6} className="claim-intro">
            <Stack gap={2}>
              <h1 ref={heading} tabIndex={-1}>
                Claim an expense
              </h1>
              {(stage === 'editing' || sending) && (
                <p>Have your receipt to hand, so you can check the amount and date.</p>
              )}
            </Stack>

            {stage === 'editing' && problems.length > 0 && (
              <Alert
                ref={summary}
                variant="danger"
                title="There is a problem"
                headingLevel={2}
                tabIndex={-1}
              >
                <Stack as="ul" gap={2} role="list" className="claim-problems">
                  {problems.map((field) => (
                    <li key={field}>
                      <Link
                        href={`#claim-${field}`}
                        onClick={(event: MouseEvent<HTMLAnchorElement>) =>
                          goToProblem(event, field)
                        }
                      >
                        {errors[field]}
                      </Link>
                    </li>
                  ))}
                </Stack>
              </Alert>
            )}
          </Stack>

          <div className="claim-main">
            {(stage === 'editing' || sending) && (
              <form noValidate onSubmit={send} aria-label="Claim an expense">
                <Stack gap={8}>
                  <Stack gap={6}>
                    <TextInput
                      ref={(input) => {
                        controls.current.purpose = input;
                      }}
                      id="claim-purpose"
                      name="purpose"
                      label="What was it for?"
                      hint="For example, train to Leeds for a client meeting"
                      required
                      readOnly={sending}
                      value={claim.purpose}
                      error={errors.purpose}
                      onChange={(event) => update('purpose', event.target.value)}
                    />

                    <div id="claim-category">
                      <RadioGroup
                        ref={(input) => {
                          controls.current.category = input;
                        }}
                        legend="Category"
                        name="category"
                        required
                        options={categories}
                        value={claim.category}
                        error={errors.category}
                        onValueChange={(value) => update('category', value)}
                      />
                    </div>

                    <div className="claim-short">
                      <TextInput
                        ref={(input) => {
                          controls.current.amount = input;
                        }}
                        id="claim-amount"
                        name="amount"
                        label="Amount in pounds"
                        hint="For example, 24.50"
                        inputMode="decimal"
                        autoComplete="off"
                        required
                        readOnly={sending}
                        value={claim.amount}
                        error={errors.amount}
                        onChange={(event) => update('amount', event.target.value)}
                        onBlur={() => checkOnLeaving('amount')}
                      />
                    </div>

                    <div className="claim-short">
                      <Field id="claim-date" label="Date you paid" error={errors.date}>
                        {(control) => (
                          <input
                            {...control}
                            ref={(input) => {
                              dateInput.current = input;
                              controls.current.date = input;
                            }}
                            type="date"
                            name="date"
                            className="pl-text-input"
                            max={today()}
                            required
                            readOnly={sending}
                            value={claim.date}
                            onChange={(event) => update('date', event.target.value)}
                            onBlur={() => checkOnLeaving('date')}
                          />
                        )}
                      </Field>
                    </div>

                    <div id="claim-paidWith">
                      <RadioGroup
                        ref={(input) => {
                          controls.current.paidWith = input;
                        }}
                        legend="How did you pay?"
                        name="paidWith"
                        required
                        options={paymentMethods}
                        value={claim.paidWith}
                        error={errors.paidWith}
                        onValueChange={(value) => update('paidWith', value)}
                      />
                    </div>

                    <Textarea
                      id="claim-notes"
                      name="notes"
                      label="Notes (optional)"
                      hint="Anything that helps explain the claim"
                      rows={3}
                      readOnly={sending}
                      value={claim.notes}
                      onChange={(event) => update('notes', event.target.value)}
                    />

                    <Checkbox
                      ref={(input) => {
                        controls.current.receipt = input;
                      }}
                      id="claim-receipt"
                      name="receipt"
                      label="I have the receipt for this expense"
                      required
                      checked={claim.receipt}
                      error={errors.receipt}
                      onChange={(event) => update('receipt', event.target.checked)}
                    />
                  </Stack>

                  <Stack
                    direction="row"
                    gap={3}
                    onPointerDown={() => {
                      pressingButton.current = true;
                    }}
                  >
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

            {stage === 'sent' && (
              <Stack gap={6}>
                <Alert
                  ref={outcome}
                  variant="success"
                  title="Claim sent"
                  headingLevel={2}
                  tabIndex={-1}
                >
                  These are the details you sent.
                </Alert>

                <dl className="claim-details">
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
                    <dd>{labelFor(paymentMethods, claim.paidWith)}</dd>
                  </div>
                  {claim.notes.trim() && (
                    <div>
                      <dt>Notes</dt>
                      <dd>{claim.notes.trim()}</dd>
                    </div>
                  )}
                </dl>

                <Stack direction="row" gap={3}>
                  <Button variant="secondary" size="lg" onClick={startAgain}>
                    Claim another expense
                  </Button>
                </Stack>
              </Stack>
            )}

            {stage === 'cancelled' && (
              <Stack gap={6}>
                <Alert
                  ref={outcome}
                  variant="info"
                  title="Claim cancelled"
                  headingLevel={2}
                  tabIndex={-1}
                >
                  Nothing was sent.
                </Alert>
                <Stack direction="row" gap={3}>
                  <Button variant="secondary" size="lg" onClick={startAgain}>
                    Start a new claim
                  </Button>
                </Stack>
              </Stack>
            )}
          </div>
        </div>
      </Container>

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
            <Button variant="danger" onClick={discard}>
              Discard claim
            </Button>
          </>
        }
      >
        <p>Your answers won’t be saved.</p>
      </Dialog>
    </>
  );
}
