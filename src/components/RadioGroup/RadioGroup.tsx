import { useId, type ReactNode } from 'react';
import { Fieldset } from '../Fieldset/Fieldset';

export interface RadioOption {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** The question. */
  legend: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Name shared by every radio, for form submission and arrow-key movement. */
  name: string;
  options: RadioOption[];
  /** Selected value (controlled). */
  value?: string;
  /** Selected value to start with (uncontrolled). Usually leave unset, so nothing is pre-selected. */
  defaultValue?: string;
  /** Called with the chosen value. */
  onValueChange?: (value: string) => void;
  /** Lay the options out in a row. Only for two or three short options, such as Yes and No. */
  inline?: boolean;
}

/** A question where people choose exactly one answer from a short list. */
export function RadioGroup({
  legend,
  hint,
  error,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  inline,
}: RadioGroupProps) {
  const id = `pl-${useId()}`;
  return (
    <Fieldset legend={legend} hint={hint} error={error} inline={inline}>
      {options.map((o, i) => {
        const inputId = `${id}-${i}`;
        const hintId = o.hint ? `${inputId}-hint` : undefined;
        return (
          <div key={o.value} className="pl-radio">
            <input
              type="radio"
              id={inputId}
              className="pl-radio__input"
              name={name}
              value={o.value}
              disabled={o.disabled}
              aria-describedby={hintId}
              aria-invalid={error ? true : undefined}
              {...(value !== undefined
                ? { checked: value === o.value, onChange: () => onValueChange?.(o.value) }
                : {
                    defaultChecked: defaultValue === o.value,
                    onChange: () => onValueChange?.(o.value),
                  })}
            />
            <label className="pl-radio__label" htmlFor={inputId}>
              {o.label}
            </label>
            {o.hint && (
              <p className="pl-radio__hint" id={hintId}>
                {o.hint}
              </p>
            )}
          </div>
        );
      })}
    </Fieldset>
  );
}
