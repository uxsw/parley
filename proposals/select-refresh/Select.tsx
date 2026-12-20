// PROPOSAL: Select refresh. See proposal.md. Started from src/components/Select/Select.tsx.
// Uses its own block name (pl-select-refresh) so none of the current Select's CSS reaches it.
import { useId, useRef, useState, type ReactNode } from 'react';
import { Select as RadixSelect } from 'radix-ui';
import { Field, Icon } from '../../src';
import { cx } from '../../src/utils/cx';

export interface SelectOption {
  value: string;
  label: ReactNode;
  /** Proposed: drawn before the label, in the list and in the closed field. Decorative. */
  icon?: ReactNode;
  /** Proposed: a second line in the list. Not shown in the closed field. */
  description?: ReactNode;
  disabled?: boolean;
}

/** Proposed: options under a heading. */
export interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

export interface SelectProps {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Options, or groups of options. */
  options: (SelectOption | SelectOptionGroup)[];
  placeholder?: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** Proposed: large (44px) is the default. */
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
    <span className="pl-select-refresh__value">
      {icon && (
        <span className="pl-select-refresh__option-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span id={id} className="pl-select-refresh__text">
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
        'pl-select-refresh__description',
        Boolean(option.icon) && 'pl-select-refresh__description--indented',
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
      className="pl-select-refresh__option"
      aria-describedby={option.description ? descriptionId : undefined}
    >
      <span className="pl-select-refresh__option-body">
        {/* Radix copies what is inside ItemText into the closed field: the icon, not the second line. */}
        <RadixSelect.ItemText>
          <OptionLabel icon={option.icon}>{option.label}</OptionLabel>
        </RadixSelect.ItemText>
        <OptionDescription option={option} id={descriptionId} />
      </span>
      <RadixSelect.ItemIndicator className="pl-select-refresh__check">
        <Icon name="check" />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
}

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
  // The list opens at the end of the page, so carry the theme and surface over to it.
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
            className={cx('pl-select-refresh', `pl-select-refresh--${size}`)}
            {...control}
          >
            <RadixSelect.Value placeholder={placeholder} />
            <RadixSelect.Icon className="pl-select-refresh__eye">
              <Icon name="chevron-down" />
            </RadixSelect.Icon>
          </RadixSelect.Trigger>
          <RadixSelect.Portal>
            {/* Only for the proposal: its CSS applies inside this attribute. */}
            <div data-proposal="select-refresh">
              <RadixSelect.Content
                className={cx('pl-select-refresh__list', `pl-select-refresh__list--${size}`)}
                // Proposed: Radix leaves the open list without a name.
                aria-label={typeof label === 'string' ? label : undefined}
                position="popper"
                sideOffset={4}
                data-theme={context.theme}
                data-surface={context.surface}
              >
                <RadixSelect.ScrollUpButton className="pl-select-refresh__scroll pl-select-refresh__scroll--up">
                  <Icon name="chevron-down" />
                </RadixSelect.ScrollUpButton>
                <RadixSelect.Viewport className="pl-select-refresh__options">
                  {options.map((o) =>
                    isGroup(o) ? (
                      <RadixSelect.Group key={o.label} className="pl-select-refresh__group">
                        <RadixSelect.Label className="pl-select-refresh__group-label">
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
                <RadixSelect.ScrollDownButton className="pl-select-refresh__scroll">
                  <Icon name="chevron-down" />
                </RadixSelect.ScrollDownButton>
              </RadixSelect.Content>
            </div>
          </RadixSelect.Portal>
        </RadixSelect.Root>
      )}
    </Field>
  );
}
