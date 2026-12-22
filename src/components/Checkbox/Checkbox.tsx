import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';
import { Fieldset } from '../Fieldset/Fieldset';
import { Icon } from '../Icon/Icon';

interface CheckboxOwnProps {
  /** Visible label. Clicking it ticks the checkbox. It can hold a link, such as to the terms. */
  label: ReactNode;
  /** Help text under the label. */
  hint?: ReactNode;
  /** Error message for a checkbox on its own. In a group, put it on the CheckboxGroup. */
  error?: ReactNode;
  /** Shows a dash: some, but not all, of a set of items are ticked. */
  indeterminate?: boolean;
  /** Marks the checkbox as having an error that is shown elsewhere, such as on a Fieldset. */
  invalid?: boolean;
  /** The checkbox itself, e.g. to move focus to the first field with an error. */
  ref?: Ref<HTMLInputElement>;
}

// No readOnly: browsers ignore it on a checkbox, so it could still be changed.
export type CheckboxProps = CheckboxOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof CheckboxOwnProps | 'type' | 'readOnly'>;

/** A single checkbox with its label. For a set of options, use CheckboxGroup. */
export function Checkbox({
  label,
  hint,
  error,
  indeterminate = false,
  invalid,
  ref,
  id,
  className,
  onChange,
  ...rest
}: CheckboxProps) {
  const generated = `pl-${useId()}`;
  const inputId = id ?? generated;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const input = useRef<HTMLInputElement>(null);
  const [changes, setChanges] = useState(0);

  // There is no HTML attribute for this. The browser also clears it on every click, so a controlled
  // checkbox sets it again after each one.
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate, changes]);

  const setInput = (element: HTMLInputElement | null) => {
    input.current = element;
    if (rest.autoFocus) markAutofocus(element);
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    if (rest.checked !== undefined) setChanges((n) => n + 1);
  };

  return (
    <div className={cx('pl-checkbox', className)}>
      <input
        id={inputId}
        aria-describedby={cx(hintId, errorId) || undefined}
        // Otherwise Firefox and Safari announce a required checkbox as invalid from the start.
        aria-invalid={Boolean(error) || (invalid ?? false)}
        {...rest}
        ref={setInput}
        type="checkbox"
        className="pl-checkbox__input"
        onChange={handleChange}
      />
      <label className="pl-checkbox__label" htmlFor={inputId}>
        {label}
      </label>
      {hint && (
        <p className="pl-checkbox__hint" id={hintId}>
          {hint}
        </p>
      )}
      {/* Always here, so an error that appears later is announced. Not in a group, which has its own. */}
      {(error || invalid === undefined) && (
        <div className="pl-checkbox__live" aria-live="polite">
          {error && (
            <p className="pl-checkbox__error" id={errorId}>
              <Icon name="status-danger" className="pl-checkbox__error-icon" />
              <span>
                <span className="pl-visually-hidden">Error: </span>
                {error}
              </span>
            </p>
          )}
        </div>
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
  /** The first checkbox that isn't disabled, e.g. to move focus to the question with an error. */
  ref?: Ref<HTMLInputElement>;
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
  ref,
}: CheckboxGroupProps) {
  const first = options.find((o) => !o.disabled);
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
          ref={o === first ? ref : undefined}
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
