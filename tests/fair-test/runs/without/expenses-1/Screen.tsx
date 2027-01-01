import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import './Screen.css';

type Stage = 'form' | 'sending' | 'sent' | 'cancelled';

type Values = {
  purpose: string;
  category: string;
  amount: string;
  date: string;
  payment: string;
  notes: string;
  receipt: boolean;
};

type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = {
  purpose: '',
  category: '',
  amount: '',
  date: '',
  payment: '',
  notes: '',
  receipt: false,
};

// In the order they appear on screen, so the first error is the topmost one.
const FIELDS: Field[] = ['purpose', 'category', 'amount', 'date', 'payment', 'notes', 'receipt'];

const CATEGORIES = ['Travel', 'Meals', 'Equipment', 'Training'];
const PAYMENTS = ['My own money', 'Company card'];

const TITLES: Record<Stage, string> = {
  form: 'Claim an expense',
  sending: 'Claim an expense',
  sent: 'Claim sent',
  cancelled: 'Claim cancelled',
};

const SEND_TIME = 2000;

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

const inputId = (field: Field) => `claim-${field}`;
const errorId = (field: Field) => `claim-${field}-error`;

// Accepts 24, 24.5, £24.50 and 1,234.50. Rejects 24,50, which could mean two things.
function parseAmount(text: string): number | null {
  const clean = text.replace(/[£\s]/g, '');
  const looksRight = /^(\d+|\d{1,3}(,\d{3})+)?(\.\d{0,2})?$/.test(clean) && /\d/.test(clean);
  return looksRight ? Number(clean.replace(/,/g, '')) : null;
}

function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function longDate(date: string): string {
  return new Date(`${date}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function checkAmount(text: string): string | undefined {
  if (!text.trim()) return 'Enter the amount, like 24.50.';
  const amount = parseAmount(text);
  if (amount === null) {
    return /^[£\s]*[\d,]*\.\d{3,}\s*$/.test(text)
      ? 'Use no more than two digits after the point, like 24.50.'
      : 'Enter the amount as a number, like 24.50.';
  }
  if (amount === 0) return 'Enter an amount that is more than £0.';
  if (amount >= 1_000_000) return 'This is £1 million or more. Check the amount and enter it again.';
}

function checkDate(date: string, unfinished: boolean): string | undefined {
  if (unfinished) return 'This is not a full, real date. Enter the day, month and year.';
  if (!date) return 'Enter the date you paid.';
  if (date < '2000-01-01') return 'Check the year. Enter all four digits.';
  if (date > today()) return 'This date is in the future. Enter today’s date or an earlier one.';
}

function check(field: Field, values: Values, dateUnfinished: boolean): string | undefined {
  switch (field) {
    case 'purpose':
      return values.purpose.trim() ? undefined : 'Enter what the expense was for.';
    case 'category':
      return values.category ? undefined : 'Choose a category.';
    case 'amount':
      return checkAmount(values.amount);
    case 'date':
      return checkDate(values.date, dateUnfinished);
    case 'payment':
      return values.payment ? undefined : 'Choose how you paid.';
    case 'receipt':
      return values.receipt
        ? undefined
        : 'You need the receipt to send this claim. Tick the box when you have it.';
    case 'notes':
      return undefined;
  }
}

function goTo(field: Field) {
  const input = document.getElementById(inputId(field));
  input?.closest('.claim-row')?.scrollIntoView({ block: 'center' });
  input?.focus({ preventScroll: true });
}

function ErrorText({ field, error }: { field: Field; error?: string }) {
  if (!error) return null;
  return (
    <p className="claim-error" id={errorId(field)}>
      {error}
    </p>
  );
}

type RowProps = {
  field: Field;
  label: ReactNode;
  hint?: string;
  error?: string;
  children: ReactNode;
};

function Row({ field, label, hint, error, children }: RowProps) {
  return (
    <div className="claim-row">
      <div className="claim-row-label">
        <label className="claim-label" htmlFor={inputId(field)}>
          {label}
        </label>
        {hint && (
          <p className="claim-hint" id={`${inputId(field)}-hint`}>
            {hint}
          </p>
        )}
      </div>
      <div className="claim-row-control">
        {children}
        <ErrorText field={field} error={error} />
      </div>
    </div>
  );
}

type ChoiceRowProps = {
  field: Field;
  label: string;
  options: string[];
  value: string;
  error?: string;
  onChoose: (option: string) => void;
};

function ChoiceRow({ field, label, options, value, error, onChoose }: ChoiceRowProps) {
  const labelId = `${inputId(field)}-label`;
  return (
    <div
      className="claim-row"
      role="radiogroup"
      aria-labelledby={labelId}
      aria-describedby={error ? errorId(field) : undefined}
      aria-invalid={Boolean(error)}
      aria-required="true"
    >
      <div className="claim-row-label">
        <span className="claim-label" id={labelId}>
          {label}
        </span>
      </div>
      <div className="claim-row-control">
        <div className={`claim-choices claim-choices-${options.length}`}>
          {options.map((option, index) => (
            <label className="claim-choice" key={option}>
              <input
                type="radio"
                id={index === 0 ? inputId(field) : undefined}
                name={field}
                value={option}
                checked={value === option}
                onChange={() => onChoose(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <ErrorText field={field} error={error} />
      </div>
    </div>
  );
}

export default function Screen() {
  const [stage, setStage] = useState<Stage>('form');
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const headingRef = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hasMoved = useRef(false);
  const jumpTo = useRef<Field | null>(null);

  const sending = stage === 'sending';
  const problems = FIELDS.filter((field) => errors[field]);

  useEffect(() => {
    if (stage === 'sending') {
      const timer = window.setTimeout(() => setStage('sent'), SEND_TIME);
      return () => window.clearTimeout(timer);
    }
    if (hasMoved.current) {
      window.scrollTo(0, 0);
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [stage]);

  // Waits for the error text to be on the page, so it is read out with the field.
  useEffect(() => {
    if (jumpTo.current) {
      goTo(jumpTo.current);
      jumpTo.current = null;
    }
  }, [errors]);

  function moveTo(next: Stage) {
    hasMoved.current = true;
    setStage(next);
  }

  function checkNow(field: Field, current: Values) {
    return check(field, current, dateRef.current?.validity.badInput ?? false);
  }

  // While someone is typing, only clear an error. Any new message waits until they leave the field.
  function update<K extends Field>(field: K, value: Values[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field] && !checkNow(field, next)) {
      setErrors({ ...errors, [field]: undefined });
    }
  }

  function recheck(field: Field) {
    if (errors[field]) setErrors({ ...errors, [field]: checkNow(field, values) });
  }

  function leaveAmount() {
    recheck('amount');
    const amount = parseAmount(values.amount);
    if (amount !== null && !checkAmount(values.amount)) {
      setValues({ ...values, amount: pounds.format(amount).replace('£', '') });
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const found: Errors = {};
    for (const field of FIELDS) {
      const error = checkNow(field, values);
      if (error) found[field] = error;
    }
    jumpTo.current = FIELDS.find((field) => found[field]) ?? null;
    setErrors(found);

    if (!jumpTo.current) {
      sendRef.current?.focus();
      moveTo('sending');
    }
  }

  function cancel() {
    const hasContent = FIELDS.some((field) => values[field] !== EMPTY[field]);
    if (hasContent) dialogRef.current?.showModal();
    else moveTo('cancelled');
  }

  function discard() {
    dialogRef.current?.close();
    moveTo('cancelled');
  }

  function startAgain() {
    setValues(EMPTY);
    setErrors({});
    moveTo('form');
  }

  const describe = (field: Field, hint = false) =>
    [hint && `${inputId(field)}-hint`, errors[field] && errorId(field)].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div className="claim">
      <title>{`${TITLES[stage]} – Harbour`}</title>

      <header className="claim-bar">
        <p className="claim-wrap claim-brand">Harbour</p>
      </header>

      <main>
        <div className="claim-heading">
          <h1 className="claim-wrap" ref={headingRef} tabIndex={-1}>
            {TITLES[stage]}
          </h1>
        </div>

        {(stage === 'form' || sending) && (
          <form className="claim-wrap claim-body" onSubmit={send} noValidate>
            <fieldset className="claim-fields" disabled={sending}>
              <Row
                field="purpose"
                label="What was it for?"
                hint="For example, train to Leeds for a site visit"
                error={errors.purpose}
              >
                <input
                  className="claim-input"
                  type="text"
                  id={inputId('purpose')}
                  value={values.purpose}
                  onChange={(event) => update('purpose', event.target.value)}
                  onBlur={() => recheck('purpose')}
                  required
                  aria-invalid={Boolean(errors.purpose)}
                  aria-describedby={describe('purpose', true)}
                />
              </Row>

              <ChoiceRow
                field="category"
                label="Category"
                options={CATEGORIES}
                value={values.category}
                error={errors.category}
                onChoose={(option) => update('category', option)}
              />

              <Row field="amount" label="Amount in pounds" error={errors.amount}>
                <div className="claim-money">
                  <span className="claim-money-sign" aria-hidden="true">
                    £
                  </span>
                  <input
                    className="claim-input"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    id={inputId('amount')}
                    value={values.amount}
                    onChange={(event) => update('amount', event.target.value)}
                    onBlur={leaveAmount}
                    required
                    aria-invalid={Boolean(errors.amount)}
                    aria-describedby={describe('amount')}
                  />
                </div>
              </Row>

              <Row field="date" label="Date you paid" error={errors.date}>
                <input
                  className="claim-input claim-input-date"
                  type="date"
                  ref={dateRef}
                  id={inputId('date')}
                  max={today()}
                  value={values.date}
                  onChange={(event) => update('date', event.target.value)}
                  onBlur={() => recheck('date')}
                  required
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={describe('date')}
                />
              </Row>

              <ChoiceRow
                field="payment"
                label="How did you pay?"
                options={PAYMENTS}
                value={values.payment}
                error={errors.payment}
                onChoose={(option) => update('payment', option)}
              />

              <Row
                field="notes"
                label={
                  <>
                    Notes <span className="claim-optional">(optional)</span>
                  </>
                }
              >
                <textarea
                  className="claim-input"
                  rows={4}
                  id={inputId('notes')}
                  value={values.notes}
                  onChange={(event) => update('notes', event.target.value)}
                />
              </Row>

              <div className="claim-row">
                <div className="claim-row-control">
                  <label className="claim-choice">
                    <input
                      type="checkbox"
                      id={inputId('receipt')}
                      checked={values.receipt}
                      onChange={(event) => update('receipt', event.target.checked)}
                      required
                      aria-invalid={Boolean(errors.receipt)}
                      aria-describedby={describe('receipt')}
                    />
                    <span>I have the receipt for this expense</span>
                  </label>
                  <ErrorText field="receipt" error={errors.receipt} />
                </div>
              </div>
            </fieldset>

            <div className="claim-row">
              <div className="claim-row-control">
                {problems.length > 0 && (
                  <section className="claim-problems" aria-labelledby="claim-problems-title">
                    <h2 id="claim-problems-title">
                      {problems.length === 1
                        ? 'Fix 1 thing, then send your claim'
                        : `Fix ${problems.length} things, then send your claim`}
                    </h2>
                    <ul>
                      {problems.map((field) => (
                        <li key={field}>
                          <a
                            href={`#${inputId(field)}`}
                            onClick={(event) => {
                              event.preventDefault();
                              goTo(field);
                            }}
                          >
                            {errors[field]}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                <div className="claim-actions">
                  <button
                    className="claim-button claim-button-main"
                    type="submit"
                    ref={sendRef}
                    aria-disabled={sending}
                  >
                    {sending && <span className="claim-spinner" aria-hidden="true" />}
                    {sending ? 'Sending…' : 'Send claim'}
                  </button>
                  <button className="claim-button" type="button" onClick={cancel} disabled={sending}>
                    Cancel
                  </button>
                </div>
                <p className="claim-unseen" role="status">
                  {sending ? 'Sending your claim' : ''}
                </p>
              </div>
            </div>
          </form>
        )}

        {stage === 'sent' && (
          <div className="claim-wrap claim-body">
            <p className="claim-lead">We have your claim. This is what you sent.</p>
            <dl className="claim-details">
              <div>
                <dt>What it was for</dt>
                <dd>{values.purpose.trim()}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{values.category}</dd>
              </div>
              <div>
                <dt>Amount</dt>
                <dd>{pounds.format(parseAmount(values.amount) ?? 0)}</dd>
              </div>
              <div>
                <dt>Date you paid</dt>
                <dd>{longDate(values.date)}</dd>
              </div>
              <div>
                <dt>How you paid</dt>
                <dd>{values.payment}</dd>
              </div>
              {values.notes.trim() && (
                <div>
                  <dt>Notes</dt>
                  <dd>{values.notes.trim()}</dd>
                </div>
              )}
              <div>
                <dt>Receipt</dt>
                <dd>You confirmed you have it</dd>
              </div>
            </dl>
            <div className="claim-actions">
              <button className="claim-button claim-button-main" type="button" onClick={startAgain}>
                Claim another expense
              </button>
            </div>
          </div>
        )}

        {stage === 'cancelled' && (
          <div className="claim-wrap claim-body">
            <p className="claim-lead">Nothing was sent.</p>
            <div className="claim-actions">
              <button className="claim-button claim-button-main" type="button" onClick={startAgain}>
                Start a new claim
              </button>
            </div>
          </div>
        )}
      </main>

      <dialog
        className="claim-dialog"
        ref={dialogRef}
        aria-labelledby="claim-dialog-title"
        aria-describedby="claim-dialog-text"
      >
        <h2 id="claim-dialog-title">Discard this claim?</h2>
        <p id="claim-dialog-text">It has not been sent. You will lose what you have entered.</p>
        <div className="claim-actions">
          <button
            className="claim-button claim-button-main"
            type="button"
            onClick={() => dialogRef.current?.close()}
          >
            Keep editing
          </button>
          <button className="claim-button" type="button" onClick={discard}>
            Discard claim
          </button>
        </div>
      </dialog>
    </div>
  );
}
