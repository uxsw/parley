// PROPOSAL: Combobox. See proposal.md. A Select you can type in, for long lists.
// Follows the WAI-ARIA editable combobox pattern: focus stays in the input, and
// aria-activedescendant points at the highlighted option.
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Popover } from 'radix-ui';
import { Field, Icon } from '../../src';
import { cx } from '../../src/utils/cx';
import {
  isGroup,
  OptionDescription,
  OptionLabel,
  type SelectOption,
  type SelectOptionGroup,
} from '../select-refresh/Select';

/** Labels are text, so they can be searched. */
export type ComboboxOption = SelectOption & { label: string };
export interface ComboboxGroup extends SelectOptionGroup {
  options: ComboboxOption[];
}

export interface ComboboxProps {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  options: (ComboboxOption | ComboboxGroup)[];
  /** Says what can be searched, e.g. "Search countries". */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  /** Called with the chosen value, or '' when the field is cleared. */
  onValueChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Drawn at the start of the field, to show it can be searched. */
  icon?: ReactNode;
  id?: string;
}

// Ignore capitals and accents: "cote" finds "Côte d’Ivoire".
const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/’/g, "'")
    .toLowerCase();

/** The label with the matching part picked out. */
function Highlighted({ label, search }: { label: string; search: string }) {
  const start = search ? plain(label).indexOf(search) : -1;
  // Only when removing accents left every letter in its place.
  if (start < 0 || plain(label).length !== label.length) return label;
  const end = start + search.length;
  return (
    <>
      {label.slice(0, start)}
      <span className="pl-combobox__match">{label.slice(start, end)}</span>
      {label.slice(end)}
    </>
  );
}

export function Combobox({
  label,
  hint,
  error,
  options,
  placeholder,
  value,
  defaultValue = '',
  onValueChange,
  name,
  required,
  disabled,
  size = 'lg',
  icon,
  id,
}: ComboboxProps) {
  const listId = useId();
  const field = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  // What has been typed since the last choice, or null when the field shows the choice.
  const [typed, setTyped] = useState<string | null>(null);
  // What the list is filtered by. Kept while the list closes, so it doesn't jump.
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<string>();
  const [context, setContext] = useState<{ theme?: string; surface: string }>({
    surface: 'default',
  });

  const all = options.flatMap((o) => (isGroup(o) ? o.options : [o])) as ComboboxOption[];
  const current = value ?? own;
  const chosen = all.find((o) => o.value === current);

  const filter = (query: string) => {
    const matches = (o: ComboboxOption) => plain(o.label).includes(query);
    const starts = (o: ComboboxOption) => (plain(o.label).startsWith(query) ? 0 : 1);
    const groups = (options.some(isGroup) ? options : [{ label: '', options }]) as ComboboxGroup[];
    return groups
      .map((g) => ({
        ...g,
        // Names that start with the search come first.
        options: g.options.filter(matches).sort((a, b) => (query ? starts(a) - starts(b) : 0)),
      }))
      .filter((g) => g.options.length);
  };
  const enabled = (query: string) =>
    filter(query)
      .flatMap((g) => g.options)
      .filter((o) => !o.disabled);

  const shown = filter(search);
  const count = shown.reduce((n, g) => n + g.options.length, 0);
  const optionId = (v: string) => `${listId}-${all.findIndex((o) => o.value === v)}`;
  const activeId = open && active !== undefined ? optionId(active) : undefined;

  // Scrolls the list, and never the page, to show an option.
  const reveal = (v?: string) => {
    const list = document.getElementById(listId);
    const option = v !== undefined && document.getElementById(optionId(v));
    if (!list || !option) return;
    const bottom = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  };
  // Select the text, so typing replaces the last choice. Always at once: any later, and it could
  // select a letter someone has just typed, which the next letter would then replace.
  const selectText = () => {
    if (document.activeElement === input.current) input.current?.select();
  };

  const show = (query: string, highlight?: string) => {
    // The list opens at the end of the page, so carry the theme and surface over to it.
    const closest = (attr: string) =>
      field.current?.closest(`[${attr}]`)?.getAttribute(attr) ?? undefined;
    setContext({ theme: closest('data-theme'), surface: closest('data-surface') ?? 'default' });
    setSearch(query);
    setActive(highlight);
    setOpen(true);
  };
  const showAll = () => {
    show('', chosen?.value);
    selectText();
  };
  const close = () => {
    setOpen(false);
    setTyped(null);
  };
  const choose = (next: string) => {
    // Put the new choice in the field now, so its text can be selected.
    flushSync(() => {
      if (next !== current) {
        setOwn(next);
        onValueChange?.(next);
      }
      close();
    });
    selectText();
  };

  // Leaving the field keeps what was typed if it names an option, clears it if it's empty, and
  // otherwise goes back to the last choice.
  const onBlur = () => {
    if (typed === null) return close();
    const exact = all.find((o) => !o.disabled && plain(o.label) === plain(typed.trim()));
    if (exact) choose(exact.value);
    else if (!typed.trim()) choose('');
    else close();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    // Enter and the arrows belong to the input method while it is composing a word.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) return showAll();
      const list = enabled(search);
      if (!list.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const from = list.findIndex((o) => o.value === active);
      const to = from < 0 ? (step > 0 ? 0 : list.length - 1) : from + step;
      const next = list[(to + list.length) % list.length].value;
      setActive(next);
      reveal(next);
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (active !== undefined) choose(active);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    }
  };

  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(control) => (
        <Popover.Root open={open}>
          <Popover.Anchor asChild>
            <div
              ref={field}
              className={cx('pl-select-refresh', `pl-select-refresh--${size}`, 'pl-combobox')}
              data-state={open ? 'open' : 'closed'}
              data-disabled={disabled ? '' : undefined}
              data-placeholder={!chosen && !typed ? '' : undefined}
              aria-invalid={control['aria-invalid']}
            >
              {icon && (
                <span className="pl-select-refresh__option-icon" aria-hidden="true">
                  {icon}
                </span>
              )}
              <input
                {...control}
                ref={input}
                className="pl-combobox__input"
                type="text"
                role="combobox"
                aria-autocomplete="list"
                // Nothing matching means there is no list to expand, only a message.
                aria-expanded={open && count > 0}
                aria-controls={open && count ? listId : undefined}
                aria-activedescendant={activeId}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                value={typed ?? chosen?.label ?? ''}
                onFocus={(e) => e.target.select()}
                onClick={() => !open && showAll()}
                onChange={(e) => {
                  const query = plain(e.target.value.trim());
                  setTyped(e.target.value);
                  show(query, query ? enabled(query)[0]?.value : undefined);
                }}
                onKeyDown={onKeyDown}
                onBlur={onBlur}
              />
              {/* A shortcut for the mouse. The keyboard and screen readers have the arrow keys. */}
              <span
                className="pl-select-refresh__eye pl-combobox__eye"
                aria-hidden="true"
                onMouseDown={(e) => {
                  e.preventDefault();
                  if (disabled) return;
                  input.current?.focus();
                  if (open) close();
                  else showAll();
                }}
              >
                <Icon name="chevron-down" />
              </span>
              {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
              <span role="status" className="pl-visually-hidden">
                {open && search && (count ? `${count} found` : `Nothing matches “${typed}”`)}
              </span>
            </div>
          </Popover.Anchor>
          <Popover.Portal>
            {/* Only for the proposal: its CSS applies inside these attributes. */}
            <div data-proposal="select-refresh">
              <div data-proposal="combobox">
                <Popover.Content
                  // Radix makes this a dialog. It only holds the list, which has its own role.
                  role="presentation"
                  className={cx(
                    'pl-select-refresh__list',
                    `pl-select-refresh__list--${size}`,
                    'pl-combobox__list',
                  )}
                  align="start"
                  sideOffset={4}
                  data-theme={context.theme}
                  data-surface={context.surface}
                  // Focus stays in the input, so clicking the list must not take it.
                  onOpenAutoFocus={(e) => {
                    e.preventDefault();
                    reveal(active);
                  }}
                  onCloseAutoFocus={(e) => e.preventDefault()}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  {count ? (
                    <div
                      id={listId}
                      role="listbox"
                      aria-label={label}
                      className="pl-select-refresh__options pl-combobox__options"
                    >
                      {shown.map((group, i) => {
                        const items = (group.options as ComboboxOption[]).map((o) => (
                          <div
                            key={o.value}
                            id={optionId(o.value)}
                            role="option"
                            aria-selected={o.value === current}
                            aria-disabled={o.disabled}
                            aria-labelledby={`${optionId(o.value)}-label`}
                            aria-describedby={
                              o.description ? `${optionId(o.value)}-description` : undefined
                            }
                            data-highlighted={o.value === active ? '' : undefined}
                            data-disabled={o.disabled ? '' : undefined}
                            className="pl-select-refresh__option"
                            onMouseMove={() => !o.disabled && setActive(o.value)}
                            onClick={() => !o.disabled && choose(o.value)}
                          >
                            <span className="pl-select-refresh__option-body">
                              <OptionLabel icon={o.icon} id={`${optionId(o.value)}-label`}>
                                <Highlighted label={o.label} search={search} />
                              </OptionLabel>
                              <OptionDescription
                                option={o}
                                id={`${optionId(o.value)}-description`}
                              />
                            </span>
                            {o.value === current && (
                              <span className="pl-select-refresh__check">
                                <Icon name="check" />
                              </span>
                            )}
                          </div>
                        ));
                        if (!group.label) return items;
                        return (
                          <div
                            key={group.label}
                            role="group"
                            aria-labelledby={`${listId}-group-${i}`}
                            className="pl-select-refresh__group"
                          >
                            <div
                              id={`${listId}-group-${i}`}
                              className="pl-select-refresh__group-label"
                            >
                              {group.label}
                            </div>
                            {items}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="pl-combobox__empty">Nothing matches “{typed ?? search}”</p>
                  )}
                </Popover.Content>
              </div>
            </div>
          </Popover.Portal>
        </Popover.Root>
      )}
    </Field>
  );
}
