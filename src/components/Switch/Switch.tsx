import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';

interface SwitchOwnProps {
  /** What the switch turns on or off, e.g. "Email notifications". Not "On" or "Off". */
  label: ReactNode;
  /** Help text under the label. */
  hint?: ReactNode;
  /** Why the change didn't happen, e.g. it couldn't be saved. Put the switch back as well. */
  error?: ReactNode;
  /** The switch itself, e.g. to move focus to it. */
  ref?: Ref<HTMLInputElement>;
}

// No readOnly: browsers ignore it on a checkbox, so it could still be changed.
export type SwitchProps = SwitchOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof SwitchOwnProps | 'type' | 'role' | 'readOnly'>;

/** Turns a setting on or off, taking effect straight away. */
export function Switch({ label, hint, error, ref, id, className, ...rest }: SwitchProps) {
  const generated = `pl-${useId()}`;
  const inputId = id ?? generated;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const setInput = (element: HTMLInputElement | null) => {
    if (rest.autoFocus) markAutofocus(element);
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  return (
    <div className={cx('pl-switch', className)}>
      <input
        id={inputId}
        // The error describes the switch but doesn't mark it invalid: it is back at a value that works.
        aria-describedby={cx(hintId, errorId) || undefined}
        {...rest}
        ref={setInput}
        type="checkbox"
        role="switch"
        className="pl-switch__input"
      />
      <label className="pl-switch__label" htmlFor={inputId}>
        {label}
      </label>
      {hint && (
        <p className="pl-switch__hint" id={hintId}>
          {hint}
        </p>
      )}
      {/* Always here, so an error that appears later is announced, without interrupting. */}
      <div className="pl-switch__live" aria-live="polite">
        {error && (
          <p className="pl-switch__error" id={errorId}>
            <Icon name="status-danger" className="pl-switch__error-icon" />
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
