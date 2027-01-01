import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import './Screen.css';

const CATEGORIES = ['Travel', 'Meals', 'Equipment', 'Training'];
const PAYMENT_METHODS = ['My own money', 'Company card'];
const SEND_TIME_MS = 2000;

type Claim = {
  purpose: string;
  category: string;
  amount: string;
  date: string;
  payment: string;
  notes: string;
  receipt: boolean;
};

type Field = keyof Claim;
type Errors = Partial<Record<Field, string>>;
type Status = 'editing' | 'sending' | 'sent' | 'cancelled';

const EMPTY_CLAIM: Claim = {
  purpose: '',
  category: '',
  amount: '',
  date: '',
  payment: '',
  notes: '',
  receipt: false,
};

// The order the fields appear on screen, so the first error listed is the first one reached.
const FIELD_ORDER: Field[] = ['purpose', 'category', 'amount', 'date', 'payment', 'notes', 'receipt'];

const fieldId = (field: Field) => `claim-${field}`;
const errorId = (field: Field) => `claim-${field}-error`;

function todayAsInputValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Returns the amount in pounds, or null if it can't be read without guessing. */
function parseAmount(text: string) {
  const cleaned = text.trim().replace(/^£\s*/, '');
  // Commas only count as thousands separators, so "12,50" is never read as 1250.
  if (!/^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(cleaned)) return null;
  return Number(cleaned.replace(/,/g, ''));
}

function formatAmount(text: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(parseAmount(text) ?? 0);
}

function formatDate(value: string) {
  return new Date(`${value}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function checkAmount(text: string) {
  if (!text.trim()) return 'Enter the amount, like 24.50';
  const amount = parseAmount(text);
  if (amount === null) return 'Enter the amount using numbers only, like 24.50';
  if (amount === 0) return 'Enter an amount that is more than £0';
  return undefined;
}

function checkDate(value: string, isIncomplete: boolean) {
  if (isIncomplete) return 'Finish the date: it needs a real day, month and year';
  if (!value) return 'Enter the date you paid';
  if (value > todayAsInputValue()) return 'This date is in the future. Enter today or an earlier date';
  if (Number(value.slice(0, 4)) < 2000) return `Check the year. Enter all four digits, like ${new Date().getFullYear()}`;
  return undefined;
}

function validate(claim: Claim, dateIsIncomplete: boolean): Errors {
  const errors: Errors = {
    purpose: claim.purpose.trim() ? undefined : 'Say what the expense was for',
    category: claim.category ? undefined : 'Choose a category',
    amount: checkAmount(claim.amount),
    date: checkDate(claim.date, dateIsIncomplete),
    payment: claim.payment ? undefined : 'Choose how you paid',
    receipt: claim.receipt ? undefined : 'Tick the box to confirm you have the receipt',
  };
  return errors;
}

function FieldError({ field, message }: { field: Field; message?: string }) {
  if (!message) return null;
  return (
    <p className="claim-error" id={errorId(field)}>
      {message}
    </p>
  );
}

type ChoicesProps = {
  field: 'category' | 'payment';
  legend: string;
  options: string[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function Choices({ field, legend, options, value, error, onChange }: ChoicesProps) {
  return (
    <fieldset
      className="claim-field"
      role="radiogroup"
      aria-required="true"
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId(field) : undefined}
    >
      <legend className="claim-label">{legend}</legend>
      <div className={`claim-choices claim-choices--${field}`}>
        {options.map((option, index) => (
          <label className="claim-choice" key={option}>
            <input
              type="radio"
              // The error list links to the first option.
              id={index === 0 ? fieldId(field) : undefined}
              name={field}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <FieldError field={field} message={error} />
    </fieldset>
  );
}

export default function Screen() {
  const [claim, setClaim] = useState<Claim>(EMPTY_CLAIM);
  const [errors, setErrors] = useState<Errors>({});
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [status, setStatus] = useState<Status>('editing');

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const discardRef = useRef<HTMLDialogElement>(null);
  const shouldFocusHeading = useRef(false);

  const isSending = status === 'sending';
  const problems = FIELD_ORDER.filter((field) => errors[field]);

  useEffect(() => {
    if (!isSending) return;
    const timer = window.setTimeout(() => showView('sent'), SEND_TIME_MS);
    return () => window.clearTimeout(timer);
  }, [isSending]);

  useEffect(() => {
    if (!shouldFocusHeading.current) return;
    shouldFocusHeading.current = false;
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus();
  }, [failedAttempts]);

  function showView(next: Status) {
    shouldFocusHeading.current = true;
    setStatus(next);
  }

  function dateIsIncomplete() {
    return dateRef.current?.validity.badInput ?? false;
  }

  function update<F extends Field>(field: F, value: Claim[F]) {
    const next = { ...claim, [field]: value };
    setClaim(next);
    // Only fields already marked wrong are rechecked, so nobody is corrected mid-typing.
    if (errors[field]) {
      setErrors({ ...errors, [field]: validate(next, dateIsIncomplete())[field] });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const found = validate(claim, dateIsIncomplete());
    setErrors(found);
    if (FIELD_ORDER.some((field) => found[field])) {
      setFailedAttempts((count) => count + 1);
      return;
    }

    // The fields become inert while sending, so move focus somewhere that stays usable.
    sendRef.current?.focus();
    setStatus('sending');
  }

  function goToField(event: MouseEvent<HTMLAnchorElement>, field: Field) {
    event.preventDefault();
    const input = document.getElementById(fieldId(field));
    input?.focus({ preventScroll: true });
    input?.closest('.claim-field')?.scrollIntoView({ block: 'center' });
  }

  function handleCancel() {
    const hasEntries = FIELD_ORDER.some((field) => claim[field] !== EMPTY_CLAIM[field]) || dateIsIncomplete();
    if (hasEntries) {
      discardRef.current?.showModal();
    } else {
      showView('cancelled');
    }
  }

  function handleDiscard() {
    discardRef.current?.close();
    showView('cancelled');
  }

  function startNewClaim() {
    setClaim(EMPTY_CLAIM);
    setErrors({});
    showView('editing');
  }

  function describedBy(field: Field, hintId?: string) {
    return [hintId, errors[field] && errorId(field)].filter(Boolean).join(' ') || undefined;
  }

  if (status === 'sent') {
    return (
      <div className="claim" lang="en-GB">
        <title>Claim sent – Harbour</title>
        <header className="claim-brand">Harbour</header>
        <main className="claim-layout">
          <div className="claim-intro">
            <span className="claim-tick" aria-hidden="true">
              ✓
            </span>
            <h1 ref={headingRef} tabIndex={-1}>
              Claim sent
            </h1>
            <p>Your claim for {formatAmount(claim.amount)} has been sent.</p>
          </div>
          <div>
            <h2 className="claim-subheading">What you sent</h2>
            <dl className="claim-details">
              <div>
                <dt>What it was for</dt>
                <dd>{claim.purpose.trim()}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{claim.category}</dd>
              </div>
              <div>
                <dt>Amount</dt>
                <dd>{formatAmount(claim.amount)}</dd>
              </div>
              <div>
                <dt>Date paid</dt>
                <dd>{formatDate(claim.date)}</dd>
              </div>
              <div>
                <dt>Paid with</dt>
                <dd>{claim.payment}</dd>
              </div>
              {claim.notes.trim() && (
                <div>
                  <dt>Notes</dt>
                  <dd>{claim.notes.trim()}</dd>
                </div>
              )}
            </dl>
            <div className="claim-actions">
              <button className="claim-button claim-button--primary" type="button" onClick={startNewClaim}>
                Claim another expense
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (status === 'cancelled') {
    return (
      <div className="claim" lang="en-GB">
        <title>Claim cancelled – Harbour</title>
        <header className="claim-brand">Harbour</header>
        <main className="claim-layout">
          <div className="claim-intro">
            <h1 ref={headingRef} tabIndex={-1}>
              Claim cancelled
            </h1>
            <p>Nothing was sent.</p>
            <div className="claim-actions">
              <button className="claim-button claim-button--primary" type="button" onClick={startNewClaim}>
                Start a new claim
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="claim" lang="en-GB">
      <title>Claim an expense – Harbour</title>
      <header className="claim-brand">Harbour</header>
      <main className="claim-layout">
        <div className="claim-intro">
          <h1 ref={headingRef} tabIndex={-1}>
            Claim an expense
          </h1>
          <p>Use one claim for each receipt. Fill in everything except notes, which are optional.</p>

          {problems.length > 0 && (
            <div
              className="claim-summary"
              ref={summaryRef}
              role="group"
              tabIndex={-1}
              aria-labelledby="claim-summary-title"
            >
              <h2 id="claim-summary-title">
                {problems.length === 1 ? 'Fix 1 thing to send your claim' : `Fix ${problems.length} things to send your claim`}
              </h2>
              <ul>
                {problems.map((field) => (
                  <li key={field}>
                    <a href={`#${fieldId(field)}`} onClick={(event) => goToField(event, field)}>
                      {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form noValidate onSubmit={handleSubmit} aria-busy={isSending}>
          <div className="claim-fields" inert={isSending}>
            <div className="claim-field">
              <label className="claim-label" htmlFor={fieldId('purpose')}>
                What was it for?
              </label>
              <p className="claim-hint" id="claim-purpose-hint">
                For example, train to Leeds for a client meeting
              </p>
              <input
                className="claim-input"
                id={fieldId('purpose')}
                type="text"
                required
                value={claim.purpose}
                aria-invalid={Boolean(errors.purpose)}
                aria-describedby={describedBy('purpose', 'claim-purpose-hint')}
                onChange={(event) => update('purpose', event.target.value)}
              />
              <FieldError field="purpose" message={errors.purpose} />
            </div>

            <Choices
              field="category"
              legend="Category"
              options={CATEGORIES}
              value={claim.category}
              error={errors.category}
              onChange={(value) => update('category', value)}
            />

            <div className="claim-pair">
              <div className="claim-field">
                <label className="claim-label" htmlFor={fieldId('amount')}>
                  Amount in pounds
                </label>
                <div className="claim-money">
                  <span aria-hidden="true">£</span>
                  <input
                    className="claim-input"
                    id={fieldId('amount')}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    required
                    value={claim.amount}
                    aria-invalid={Boolean(errors.amount)}
                    aria-describedby={describedBy('amount')}
                    onChange={(event) => update('amount', event.target.value)}
                  />
                </div>
                <FieldError field="amount" message={errors.amount} />
              </div>

              <div className="claim-field">
                <label className="claim-label" htmlFor={fieldId('date')}>
                  Date you paid
                </label>
                <input
                  className="claim-input"
                  id={fieldId('date')}
                  ref={dateRef}
                  type="date"
                  required
                  max={todayAsInputValue()}
                  value={claim.date}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={describedBy('date')}
                  onChange={(event) => update('date', event.target.value)}
                />
                <FieldError field="date" message={errors.date} />
              </div>
            </div>

            <Choices
              field="payment"
              legend="How did you pay?"
              options={PAYMENT_METHODS}
              value={claim.payment}
              error={errors.payment}
              onChange={(value) => update('payment', value)}
            />

            <div className="claim-field">
              <label className="claim-label" htmlFor={fieldId('notes')}>
                Notes <span className="claim-optional">(optional)</span>
              </label>
              <textarea
                className="claim-input"
                id={fieldId('notes')}
                rows={3}
                value={claim.notes}
                onChange={(event) => update('notes', event.target.value)}
              />
            </div>

            <div className="claim-field">
              <label className="claim-choice">
                <input
                  id={fieldId('receipt')}
                  type="checkbox"
                  required
                  checked={claim.receipt}
                  aria-invalid={Boolean(errors.receipt)}
                  aria-describedby={describedBy('receipt')}
                  onChange={(event) => update('receipt', event.target.checked)}
                />
                <span>I have the receipt for this expense</span>
              </label>
              <FieldError field="receipt" message={errors.receipt} />
            </div>
          </div>

          <div className="claim-actions">
            <button
              className="claim-button claim-button--primary"
              ref={sendRef}
              type="submit"
              aria-disabled={isSending}
            >
              {isSending && <span className="claim-spinner" aria-hidden="true" />}
              {isSending ? 'Sending…' : 'Send claim'}
            </button>
            <button className="claim-button" type="button" disabled={isSending} onClick={handleCancel}>
              Cancel
            </button>
          </div>
          <p className="claim-visually-hidden" role="status">
            {isSending ? 'Sending your claim' : ''}
          </p>
        </form>
      </main>

      <dialog className="claim-dialog" ref={discardRef} aria-labelledby="claim-discard-title">
        <h2 id="claim-discard-title">Discard this claim?</h2>
        <p>It hasn’t been sent, and what you’ve entered will be lost.</p>
        <div className="claim-actions">
          <button className="claim-button" type="button" onClick={() => discardRef.current?.close()}>
            Keep editing
          </button>
          <button className="claim-button claim-button--danger" type="button" onClick={handleDiscard}>
            Discard claim
          </button>
        </div>
      </dialog>
    </div>
  );
}
