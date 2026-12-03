import { useId, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

interface FieldsetOwnProps {
  /** The question or group name. Required: it is announced before each control in the group. */
  legend: ReactNode;
  /** Help text under the legend. */
  hint?: ReactNode;
  /** Error message for the group as a whole. */
  error?: ReactNode;
  /** Lay the options out in a wrapping row. Only for two or three short options. */
  inline?: boolean;
  children: ReactNode;
}

export type FieldsetProps = FieldsetOwnProps &
  Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, keyof FieldsetOwnProps>;

/** Groups related controls, such as radios, checkboxes or the parts of an address, under a legend. */
export function Fieldset({
  legend,
  hint,
  error,
  inline = false,
  className,
  children,
  ...rest
}: FieldsetProps) {
  const id = `pl-${useId()}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <fieldset
      className={cx('pl-fieldset', Boolean(error) && 'pl-fieldset--error', className)}
      aria-describedby={describedBy}
      {...rest}
    >
      <legend className="pl-fieldset__legend">{legend}</legend>
      {hint && (
        <p className="pl-fieldset__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="pl-fieldset__error" id={errorId}>
          <span className="pl-visually-hidden">Error: </span>
          {error}
        </p>
      )}
      <div className={cx('pl-fieldset__content', inline && 'pl-fieldset__content--row')}>
        {children}
      </div>
    </fieldset>
  );
}
