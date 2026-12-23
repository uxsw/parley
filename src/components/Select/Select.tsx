import { useId, useRef, useState, type ReactNode } from 'react';
import { Select as RadixSelect } from 'radix-ui';
import { cx } from '../../utils/cx';
import { overlayContainer } from '../../utils/overlay';
import { Field } from '../Field/Field';
import { Icon } from '../Icon/Icon';

export interface SelectOption {
  value: string;
  label: ReactNode;
  /** Drawn before the label, in the list and in the closed field. Decorative. */
  icon?: ReactNode;
  /** A second line in the list. Not shown in the closed field. */
  description?: ReactNode;
  disabled?: boolean;
}

/** Options under a heading. */
export interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

export interface SelectProps {
  /** Visible label. Required. */
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Options, or groups of options. */
  options: (SelectOption | SelectOptionGroup)[];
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
  /** Height. Large (44px) is the default. Use the others in dense places such as toolbars. */
  size?: 'sm' | 'md' | 'lg';
  id?: string;
}

export const isGroup = (o: SelectOption | SelectOptionGroup): o is SelectOptionGroup =>
  'options' in o;

/** The icon and label, as shown in the list and the closed field. */
export function OptionLabel({
  icon,
  id,
  children,
}: {
  icon?: ReactNode;
  id?: string;
  children: ReactNode;
}) {
  return (
    <span className="pl-select__value">
      {icon && (
        <span className="pl-select__option-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span id={id} className="pl-select__text">
        {children}
      </span>
    </span>
  );
}

export function OptionDescription({ option, id }: { option: SelectOption; id: string }) {
  if (!option.description) return null;
  return (
    <span
      id={id}
      className={cx(
        'pl-select__description',
        Boolean(option.icon) && 'pl-select__description--indented',
      )}
    >
      {option.description}
    </span>
  );
}

function Option({ option }: { option: SelectOption }) {
  const descriptionId = useId();
  return (
    <RadixSelect.Item
      value={option.value}
      disabled={option.disabled}
      className="pl-select__option"
      aria-describedby={option.description ? descriptionId : undefined}
    >
      <span className="pl-select__option-body">
        {/* Radix copies what is inside ItemText into the closed field: the icon, not the second line. */}
        <RadixSelect.ItemText>
          <OptionLabel icon={option.icon}>{option.label}</OptionLabel>
        </RadixSelect.ItemText>
        <OptionDescription option={option} id={descriptionId} />
      </span>
      <RadixSelect.ItemIndicator className="pl-select__check">
        <Icon name="check" />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
}

/**
 * Choose one option from a list. Built on Radix Select, so the option list is fully styled
 * and keyboard accessible. In plain HTML, use a native <select class="pl-select pl-select--native">.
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
  size = 'lg',
  id,
}: SelectProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  // The list opens in a portal at the end of the page, or of the dialog it's in, so carry the
  // trigger's theme and surface over to it.
  const [context, setContext] = useState<{
    theme?: string;
    surface: string;
    container?: HTMLElement;
  }>({ surface: 'default' });
  const onOpenChange = (open: boolean) => {
    if (!open || !trigger.current) return;
    setContext({
      theme: trigger.current.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined,
      surface: trigger.current.closest('[data-surface]')?.getAttribute('data-surface') ?? 'default',
      container: overlayContainer(trigger.current),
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
            className={cx('pl-select', size !== 'lg' && `pl-select--${size}`)}
            {...control}
          >
            <RadixSelect.Value placeholder={placeholder} />
            <RadixSelect.Icon className="pl-select__eye">
              <Icon name="chevron-down" />
            </RadixSelect.Icon>
          </RadixSelect.Trigger>
          <RadixSelect.Portal container={context.container}>
            <RadixSelect.Content
              className={cx('pl-select__menu', size !== 'lg' && `pl-select__menu--${size}`)}
              // Radix leaves the open list without a name.
              aria-label={typeof label === 'string' ? label : undefined}
              position="popper"
              sideOffset={4}
              data-theme={context.theme}
              data-surface={context.surface}
            >
              <RadixSelect.ScrollUpButton className="pl-select__scroll pl-select__scroll--up">
                <Icon name="chevron-down" />
              </RadixSelect.ScrollUpButton>
              <RadixSelect.Viewport className="pl-select__options">
                {options.map((o) =>
                  isGroup(o) ? (
                    <RadixSelect.Group key={o.label} className="pl-select__group">
                      <RadixSelect.Label className="pl-select__group-label">
                        {o.label}
                      </RadixSelect.Label>
                      {o.options.map((option) => (
                        <Option key={option.value} option={option} />
                      ))}
                    </RadixSelect.Group>
                  ) : (
                    <Option key={o.value} option={o} />
                  ),
                )}
              </RadixSelect.Viewport>
              <RadixSelect.ScrollDownButton className="pl-select__scroll">
                <Icon name="chevron-down" />
              </RadixSelect.ScrollDownButton>
            </RadixSelect.Content>
          </RadixSelect.Portal>
        </RadixSelect.Root>
      )}
    </Field>
  );
}
