import { useId, type ReactNode, type Ref } from 'react';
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
  /** Selected value (controlled). Use an empty string while nothing is chosen. */
  value?: string;
  /** Selected value to start with (uncontrolled). Usually leave unset, so nothing is pre-selected. */
  defaultValue?: string;
  /** Called with the chosen value. */
  onValueChange?: (value: string) => void;
  /** Lay the options out in a row. Only for two or three short options, such as Yes and No. */
  inline?: boolean;
  /** An answer is needed. The browser checks this too, unless the form has `noValidate`. */
  required?: boolean;
  /** The first radio that isn't disabled, e.g. to move focus to the question with an error. */
  ref?: Ref<HTMLInputElement>;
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
  required,
  ref,
}: RadioGroupProps) {
  const id = `pl-${useId()}`;
  const first = options.find((o) => !o.disabled);
  return (
    <Fieldset legend={legend} hint={hint} error={error} inline={inline}>
      {options.map((o, i) => {
        const inputId = `${id}-${i}`;
        const hintId = o.hint ? `${inputId}-hint` : undefined;
        return (
          <div key={o.value} className="pl-radio">
            <input
              ref={o === first ? ref : undefined}
              type="radio"
              id={inputId}
              className="pl-radio__input"
              name={name}
              value={o.value}
              disabled={o.disabled}
              aria-describedby={hintId}
              required={required}
              // Otherwise Firefox and Safari can announce a required radio as invalid from the start.
              aria-invalid={Boolean(error)}
              onChange={() => onValueChange?.(o.value)}
              {...(value !== undefined
                ? { checked: value === o.value }
                : { defaultChecked: defaultValue === o.value })}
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
