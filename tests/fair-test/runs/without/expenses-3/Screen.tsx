import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import './Screen.css';

type Claim = {
  purpose: string;
  category: string;
  amount: string;
  date: string;
  paidWith: string;
  notes: string;
  receipt: boolean;
};

type Field = keyof Claim;
type Errors = Partial<Record<Field, string>>;
type Phase = 'editing' | 'sending' | 'sent' | 'cancelled';

const SEND_TIME_MS = 2000;
const CATEGORIES = ['Travel', 'Meals', 'Equipment', 'Training'];
const PAYMENT_METHODS = ['Own money', 'Company card'];

const EMPTY_CLAIM: Claim = {
  purpose: '',
  category: '',
  amount: '',
  date: '',
  paidWith: '',
  notes: '',
  receipt: false,
};

// In the order they appear on screen, so the first error is the first problem.
const FIELD_ORDER: Field[] = ['purpose', 'category', 'amount', 'date', 'paidWith', 'notes', 'receipt'];

const FIELD_NAMES: Record<Field, string> = {
  purpose: 'What it was for',
  category: 'Category',
  amount: 'Amount',
  date: 'Date',
  paidWith: 'Paid with',
  notes: 'Notes',
  receipt: 'Receipt',
};

const fieldId = (field: Field) => `claim-${field}`;
const errorId = (field: Field) => `claim-${field}-error`;

/** Today in the user's own time zone, as YYYY-MM-DD. */
function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

const cleanAmount = (amount: string) => amount.replace(/[£\s]/g, '');
const toPounds = (amount: string) => Number(cleanAmount(amount).replace(/,/g, ''));

function formatPounds(amount: string) {
  return toPounds(amount).toLocaleString('en-GB', { style: 'currency', currency: 'GBP' });
}

function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function checkAmount(amount: string) {
  const cleaned = cleanAmount(amount);
  if (!cleaned) return 'Enter the amount, for example 12.50.';
  if (/^[\d,]*\.\d{3,}$/.test(cleaned)) {
    return 'Use no more than two digits for the pence, for example 12.50.';
  }
  // Commas are only accepted between thousands, so 12,50 is never read as 1,250.
  const isNumber = /^(\d+|\d{1,3}(,\d{3})+)?(\.\d{0,2})?$/.test(cleaned) && /\d/.test(cleaned);
  if (!isNumber) return 'Enter the amount in numbers, with a full stop before any pence, for example 12.50.';
  if (toPounds(amount) === 0) return 'Enter an amount above £0.';
  return undefined;
}

function checkDate(date: string) {
  if (!date) return 'Enter the date on the receipt, with the day, month and year.';
  if (date > today()) return 'This date is in the future. Enter today’s date or an earlier one.';
  if (date < '2000') return `Enter the year in full, for example ${new Date().getFullYear()}.`;
  return undefined;
}

function validate(claim: Claim): Errors {
  const errors: Errors = {
    purpose: claim.purpose.trim() ? undefined : 'Say what the expense was for.',
    category: claim.category ? undefined : 'Choose a category.',
    amount: checkAmount(claim.amount),
    date: checkDate(claim.date),
    paidWith: claim.paidWith ? undefined : 'Choose how you paid.',
    receipt: claim.receipt ? undefined : 'Tick the box to confirm you have the receipt.',
  };
  return errors;
}

const fieldsIn = (errors: Errors) => FIELD_ORDER.filter((field) => errors[field]);

function ErrorText({ field, errors }: { field: Field; errors: Errors }) {
  if (!errors[field]) return null;
  return (
    <p className="claim-error" id={errorId(field)}>
      {errors[field]}
    </p>
  );
}

type ChoiceProps = {
  field: 'category' | 'paidWith';
  legend: string;
  options: string[];
  value: string;
  errors: Errors;
  onChange: (value: string) => void;
};

function Choice({ field, legend, options, value, errors, onChange }: ChoiceProps) {
  return (
    <fieldset
      className={errors[field] ? 'claim-field has-error' : 'claim-field'}
      aria-describedby={errors[field] ? errorId(field) : undefined}
    >
      <legend className="claim-label">{legend}</legend>
      <div className={`claim-options claim-options-${options.length}`}>
        {options.map((option, index) => (
          <label className="claim-option" key={option}>
            <input
              type="radio"
              id={index === 0 ? fieldId(field) : undefined}
              name={field}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              required
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <ErrorText field={field} errors={errors} />
    </fieldset>
  );
}

export default function Screen() {
  const [claim, setClaim] = useState(EMPTY_CLAIM);
  const [phase, setPhase] = useState<Phase>('editing');
  const [errors, setErrors] = useState<Errors>({});
  // The errors found at the last attempt. The summary keeps its rows as they
  // are fixed, so the form doesn't jump while someone is typing in it.
  const [reported, setReported] = useState<Errors>({});
  const [failedAttempts, setFailedAttempts] = useState(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const lastPhase = useRef<Phase>(phase);

  useEffect(() => {
    if (phase !== 'sending') return;
    const timer = setTimeout(() => setPhase('sent'), SEND_TIME_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (lastPhase.current === phase) return;
    lastPhase.current = phase;
    if (phase === 'sending') {
      sendRef.current?.focus();
    } else {
      window.scrollTo(0, 0);
      headingRef.current?.focus();
    }
  }, [phase]);

  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus();
  }, [failedAttempts]);

  function update<F extends Field>(field: F, value: Claim[F]) {
    const next = { ...claim, [field]: value };
    setClaim(next);
    // Only recheck a field already marked wrong; don't interrupt a first answer.
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (phase === 'sending') return;

    const found = validate(claim);
    setErrors(found);
    setReported(found);
    if (fieldsIn(found).length > 0) {
      setFailedAttempts((count) => count + 1);
    } else {
      setPhase('sending');
    }
  }

  function goToField(event: MouseEvent, field: Field) {
    event.preventDefault();
    const input = document.getElementById(fieldId(field));
    input?.closest('.claim-field')?.scrollIntoView({ block: 'center' });
    input?.focus({ preventScroll: true });
  }

  function startAgain() {
    setClaim(EMPTY_CLAIM);
    setErrors({});
    setReported({});
    setPhase('editing');
  }

  const sending = phase === 'sending';
  const remaining = fieldsIn(errors).length;
  const hasAnswers = FIELD_ORDER.some((field) => claim[field] !== EMPTY_CLAIM[field]);

  let heading = 'Claim an expense';
  let intro = 'Have your receipt to hand. You’ll need the amount and date from it.';
  if (phase === 'sent') {
    heading = 'Claim sent';
    intro = `Your claim for ${formatPounds(claim.amount)} has been sent.`;
  } else if (phase === 'cancelled') {
    heading = 'Claim cancelled';
    intro = 'Nothing was sent.';
  }

  let summaryTitle = 'All fixed. You can send your claim now.';
  if (remaining === 1) summaryTitle = 'There is 1 thing to fix';
  if (remaining > 1) summaryTitle = `There are ${remaining} things to fix`;

  const inputProps = (field: Field) => ({
    id: fieldId(field),
    name: field,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? errorId(field) : undefined,
  });
  const fieldClass = (field: Field) => (errors[field] ? 'claim-field has-error' : 'claim-field');

  return (
    <div className="claim">
      <title>{`${heading} – Harbour`}</title>

      <header className="claim-panel">
        <div className="claim-panel-inner">
          <p className="claim-brand">Harbour</p>
          {phase === 'sent' && <span className="claim-tick" aria-hidden="true" />}
          <h1 ref={headingRef} tabIndex={-1}>
            {heading}
          </h1>
          <p className="claim-intro">{intro}</p>
        </div>
      </header>

      <main className="claim-main">
        {(phase === 'editing' || sending) && (
          <form className="claim-form" onSubmit={handleSubmit} noValidate>
            {fieldsIn(reported).length > 0 && (
              <div
                className={remaining > 0 ? 'claim-summary' : 'claim-summary is-fixed'}
                ref={summaryRef}
                tabIndex={-1}
                role="group"
                aria-labelledby="claim-summary-title"
              >
                <h2 id="claim-summary-title">{summaryTitle}</h2>
                <ul>
                  {fieldsIn(reported).map((field) => (
                    <li key={field}>
                      {errors[field] ? (
                        <a href={`#${fieldId(field)}`} onClick={(event) => goToField(event, field)}>
                          {errors[field]}
                        </a>
                      ) : (
                        <span className="claim-fixed">Fixed: {FIELD_NAMES[field]}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="claim-fields" inert={sending}>
              <div className={fieldClass('purpose')}>
                <label className="claim-label" htmlFor={fieldId('purpose')}>
                  What was it for?
                </label>
                <p className="claim-hint" id="claim-purpose-hint">
                  For example, train to Leeds for a client visit
                </p>
                <input
                  {...inputProps('purpose')}
                  className="claim-input"
                  type="text"
                  value={claim.purpose}
                  onChange={(event) => update('purpose', event.target.value)}
                  aria-describedby={
                    errors.purpose ? `claim-purpose-hint ${errorId('purpose')}` : 'claim-purpose-hint'
                  }
                  autoComplete="off"
                  required
                />
                <ErrorText field="purpose" errors={errors} />
              </div>

              <Choice
                field="category"
                legend="Category"
                options={CATEGORIES}
                value={claim.category}
                errors={errors}
                onChange={(value) => update('category', value)}
              />

              <div className="claim-pair">
                <div className={fieldClass('amount')}>
                  <label className="claim-label" htmlFor={fieldId('amount')}>
                    Amount in pounds
                  </label>
                  <div className="claim-money">
                    <span aria-hidden="true">£</span>
                    <input
                      {...inputProps('amount')}
                      className="claim-input"
                      type="text"
                      inputMode="decimal"
                      value={claim.amount}
                      onChange={(event) => update('amount', event.target.value)}
                      autoComplete="off"
                      required
                    />
                  </div>
                  <ErrorText field="amount" errors={errors} />
                </div>

                <div className={fieldClass('date')}>
                  <label className="claim-label" htmlFor={fieldId('date')}>
                    Date on the receipt
                  </label>
                  <input
                    {...inputProps('date')}
                    className="claim-input"
                    type="date"
                    max={today()}
                    value={claim.date}
                    onChange={(event) => update('date', event.target.value)}
                    required
                  />
                  <ErrorText field="date" errors={errors} />
                </div>
              </div>

              <Choice
                field="paidWith"
                legend="How did you pay?"
                options={PAYMENT_METHODS}
                value={claim.paidWith}
                errors={errors}
                onChange={(value) => update('paidWith', value)}
              />

              <div className={fieldClass('notes')}>
                <label className="claim-label" htmlFor={fieldId('notes')}>
                  Notes <span className="claim-optional">(optional)</span>
                </label>
                <textarea
                  {...inputProps('notes')}
                  className="claim-input"
                  rows={3}
                  value={claim.notes}
                  onChange={(event) => update('notes', event.target.value)}
                />
              </div>

              <div className={fieldClass('receipt')}>
                <label className="claim-option">
                  <input
                    {...inputProps('receipt')}
                    type="checkbox"
                    checked={claim.receipt}
                    onChange={(event) => update('receipt', event.target.checked)}
                    required
                  />
                  <span>I have the receipt for this expense</span>
                </label>
                <ErrorText field="receipt" errors={errors} />
              </div>
            </div>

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
              <button
                className="claim-button"
                type="button"
                disabled={sending}
                onClick={() => setPhase('cancelled')}
              >
                Cancel
              </button>
            </div>
            <p className="claim-visually-hidden" role="status">
              {sending ? 'Sending your claim' : ''}
            </p>
          </form>
        )}

        {phase === 'sent' && (
          <div className="claim-form">
            <h2 className="claim-details-title">What you sent</h2>
            <dl className="claim-details">
              <div>
                <dt>{FIELD_NAMES.purpose}</dt>
                <dd>{claim.purpose.trim()}</dd>
              </div>
              <div>
                <dt>{FIELD_NAMES.category}</dt>
                <dd>{claim.category}</dd>
              </div>
              <div>
                <dt>{FIELD_NAMES.amount}</dt>
                <dd>{formatPounds(claim.amount)}</dd>
              </div>
              <div>
                <dt>{FIELD_NAMES.date}</dt>
                <dd>{formatDate(claim.date)}</dd>
              </div>
              <div>
                <dt>{FIELD_NAMES.paidWith}</dt>
                <dd>{claim.paidWith}</dd>
              </div>
              {claim.notes.trim() && (
                <div>
                  <dt>{FIELD_NAMES.notes}</dt>
                  <dd className="claim-details-notes">{claim.notes.trim()}</dd>
                </div>
              )}
            </dl>
            <div className="claim-actions">
              <button className="claim-button claim-button-main" type="button" onClick={startAgain}>
                Claim another expense
              </button>
            </div>
          </div>
        )}

        {phase === 'cancelled' && (
          <div className="claim-form">
            {hasAnswers && (
              <p className="claim-message">
                Cancelled by mistake? Your answers are still here until you leave this page.
              </p>
            )}
            <div className="claim-actions">
              {hasAnswers && (
                <button
                  className="claim-button claim-button-main"
                  type="button"
                  onClick={() => setPhase('editing')}
                >
                  Go back to my claim
                </button>
              )}
              <button
                className={hasAnswers ? 'claim-button' : 'claim-button claim-button-main'}
                type="button"
                onClick={startAgain}
              >
                Start a new claim
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
