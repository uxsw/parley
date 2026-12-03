import { useRef, useState, type ReactNode } from 'react';
import { Select as RadixSelect } from 'radix-ui';
import { cx } from '../../utils/cx';
import { Field } from '../Field/Field';

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  /** Visible label. Required. */
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  options: SelectOption[];
  /** Shown until something is chosen, e.g. "Choose a country". */
  placeholder?: ReactNode;
  /** Selected value (controlled). */
  value?: string;
  /** Selected value to start with (uncontrolled). */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Name for form submission. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** Height and text size. Match nearby inputs and buttons. */
  size?: 'sm' | 'md' | 'lg';
  id?: string;
}

const Chevron = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Tick = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/**
 * Choose one option from a list. Built on Radix Select, so the option list is fully styled
 * and keyboard accessible. In plain HTML, use a native <select class="pl-select">.
 */
export function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  disabled,
  size = 'md',
  id,
}: SelectProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  // The list opens in a portal at the end of the page, so carry the trigger's theme and
  // surface over to it.
  const [context, setContext] = useState<{ theme?: string; surface: string }>({
    surface: 'default',
  });
  const onOpenChange = (open: boolean) => {
    if (!open || !trigger.current) return;
    setContext({
      theme: trigger.current.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined,
      surface: trigger.current.closest('[data-surface]')?.getAttribute('data-surface') ?? 'default',
    });
  };

  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(control) => (
        <RadixSelect.Root
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          onOpenChange={onOpenChange}
          name={name}
          required={required}
          disabled={disabled}
        >
          <RadixSelect.Trigger
            ref={trigger}
            className={cx('pl-select', size !== 'md' && `pl-select--${size}`)}
            {...control}
          >
            <RadixSelect.Value placeholder={placeholder} />
            <RadixSelect.Icon className="pl-select__icon">
              <Chevron />
            </RadixSelect.Icon>
          </RadixSelect.Trigger>
          <RadixSelect.Portal>
            <RadixSelect.Content
              className="pl-select__menu"
              position="popper"
              sideOffset={4}
              data-theme={context.theme}
              data-surface={context.surface}
            >
              <RadixSelect.Viewport>
                {options.map((o) => (
                  <RadixSelect.Item
                    key={o.value}
                    value={o.value}
                    disabled={o.disabled}
                    className="pl-select__option"
                  >
                    <RadixSelect.ItemIndicator className="pl-select__check">
                      <Tick />
                    </RadixSelect.ItemIndicator>
                    <RadixSelect.ItemText>{o.label}</RadixSelect.ItemText>
                  </RadixSelect.Item>
                ))}
              </RadixSelect.Viewport>
            </RadixSelect.Content>
          </RadixSelect.Portal>
        </RadixSelect.Root>
      )}
    </Field>
  );
}
