import { useId, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';

interface FieldsetOwnProps {
  /** The question or group name. Required: it is announced before each control in the group. */
  legend: ReactNode;
  /** Help text under the legend. */
  hint?: ReactNode;
  /** Error message for the group as a whole, shown under the options. */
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
  'aria-describedby': describedByProp,
  ...rest
}: FieldsetProps) {
  const id = `pl-${useId()}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = cx(describedByProp, hintId, errorId) || undefined;
  return (
    <fieldset className={cx('pl-fieldset', className)} aria-describedby={describedBy} {...rest}>
      <legend className="pl-fieldset__legend">{legend}</legend>
      {hint && (
        <p className="pl-fieldset__hint" id={hintId}>
          {hint}
        </p>
      )}
      <div className={cx('pl-fieldset__content', inline && 'pl-fieldset__content--row')}>
        {children}
      </div>
      {/* Always here, so an error that appears later is announced, without interrupting. */}
      <div className="pl-fieldset__live" aria-live="polite">
        {error && (
          <p className="pl-fieldset__error" id={errorId}>
            <Icon name="status-danger" className="pl-fieldset__error-icon" />
            <span>
              <span className="pl-visually-hidden">Error: </span>
              {error}
            </span>
          </p>
        )}
      </div>
    </fieldset>
  );
}
