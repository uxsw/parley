import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

interface SwitchOwnProps {
  /** What the switch turns on or off, e.g. "Email notifications". Not "On" or "Off". */
  label: ReactNode;
  /** Help text under the label. */
  hint?: ReactNode;
}

export type SwitchProps = SwitchOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof SwitchOwnProps | 'type' | 'role'>;

/** Turns a setting on or off, taking effect straight away. */
export function Switch({ label, hint, id, className, ...rest }: SwitchProps) {
  const generated = `pl-${useId()}`;
  const inputId = id ?? generated;
  const hintId = hint ? `${inputId}-hint` : undefined;
  return (
    <div className={cx('pl-switch', className)}>
      <input
        type="checkbox"
        role="switch"
        id={inputId}
        className="pl-switch__input"
        aria-describedby={hintId}
        {...rest}
      />
      <label className="pl-switch__label" htmlFor={inputId}>
        {label}
      </label>
      {hint && (
        <p className="pl-switch__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}
