import { useId, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';

/** Props a Field passes to its control so the label, hint and error are announced. */
export interface FieldControlProps {
  id: string;
  'aria-describedby'?: string;
  'aria-invalid': boolean;
}

export interface FieldProps {
  /** Visible label. Always required: placeholders are not labels. */
  label: ReactNode;
  /** Help text shown under the label. */
  hint?: ReactNode;
  /** Error message, shown under the control. Also marks the control as invalid. */
  error?: ReactNode;
  /** id for the control. Generated if not given. */
  id?: string;
  className?: string;
  /** Render the control, spreading the props given: {(props) => <input {...props} />} */
  children: (control: FieldControlProps) => ReactNode;
}

/** Label, hint and error message around a form control. TextInput, Textarea, Select and Combobox use it. */
export function Field({ label, hint, error, id, className, children }: FieldProps) {
  const generated = useId();
  const controlId = id ?? `pl-${generated}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('pl-field', className)}>
      <label className="pl-field__label" htmlFor={controlId}>
        {label}
      </label>
      {hint && (
        <p className="pl-field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {children({
        id: controlId,
        'aria-describedby': describedBy,
        // Never left out: Firefox and Safari announce an empty required field as invalid from the start.
        'aria-invalid': Boolean(error),
      })}
      {/* Always here, so an error that appears later is announced, without interrupting. */}
      <div className="pl-field__live" aria-live="polite">
        {error && (
          <p className="pl-field__error" id={errorId}>
            <Icon name="status-danger" className="pl-field__error-icon" />
            <span>
              <span className="pl-visually-hidden">Error: </span>
              {error}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
