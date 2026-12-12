import { useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Fieldset } from '../Fieldset/Fieldset';

interface CheckboxOwnProps {
  /** Visible label. Clicking it toggles the checkbox. */
  label: ReactNode;
  /** Help text under the label. */
  hint?: ReactNode;
  /** Shows a dash: some, but not all, of a set of items are selected. */
  indeterminate?: boolean;
  /** Marks the checkbox as having an error. Put the message on the CheckboxGroup or Fieldset. */
  invalid?: boolean;
}

export type CheckboxProps = CheckboxOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof CheckboxOwnProps | 'type'>;

/** A single checkbox with its label. For a set of options, use CheckboxGroup. */
export function Checkbox({
  label,
  hint,
  indeterminate = false,
  invalid,
  id,
  className,
  ...rest
}: CheckboxProps) {
  const generated = `pl-${useId()}`;
  const inputId = id ?? generated;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <div className={cx('pl-checkbox', className)}>
      <input
        ref={ref}
        type="checkbox"
        id={inputId}
        className="pl-checkbox__input"
        aria-describedby={hintId}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      <label className="pl-checkbox__label" htmlFor={inputId}>
        {label}
      </label>
      {hint && (
        <p className="pl-checkbox__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

export interface CheckboxOption {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  /** The question. */
  legend: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Name shared by every checkbox, for form submission. */
  name: string;
  options: CheckboxOption[];
  /** Selected values (controlled). */
  value?: string[];
  /** Selected values to start with (uncontrolled). */
  defaultValue?: string[];
  /** Called with every selected value. */
  onValueChange?: (value: string[]) => void;
  /** Lay the options out in a row. Only for two or three short options. */
  inline?: boolean;
}

/** A question with several checkboxes, where people can choose any number of answers. */
export function CheckboxGroup({
  legend,
  hint,
  error,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  inline,
}: CheckboxGroupProps) {
  const toggle = (v: string, input: HTMLInputElement) => {
    if (!onValueChange) return;
    if (value !== undefined) {
      onValueChange(input.checked ? [...value, v] : value.filter((x) => x !== v));
      return;
    }
    // Uncontrolled: the browser holds the choices, so read them from the group. This stays right
    // after a form reset, which a copy kept in state would miss.
    const boxes = input.closest('fieldset')?.querySelectorAll<HTMLInputElement>('input') ?? [];
    onValueChange(
      [...boxes].filter((box) => box.name === name && box.checked).map((box) => box.value),
    );
  };
  return (
    <Fieldset legend={legend} hint={hint} error={error} inline={inline}>
      {options.map((o) => (
        <Checkbox
          key={o.value}
          name={name}
          value={o.value}
          label={o.label}
          hint={o.hint}
          disabled={o.disabled}
          invalid={Boolean(error)}
          onChange={(e) => toggle(o.value, e.target)}
          {...(value !== undefined
            ? { checked: value.includes(o.value) }
            : { defaultChecked: defaultValue?.includes(o.value) })}
        />
      ))}
    </Fieldset>
  );
}
