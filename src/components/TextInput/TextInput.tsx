import {
  useEffect,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';
import { Field } from '../Field/Field';
import { Icon } from '../Icon/Icon';

interface TextInputOwnProps {
  /** Visible label. Required. */
  label: ReactNode;
  /** Help text under the label, e.g. the format expected. */
  hint?: ReactNode;
  /** Error message. Shows the error style and is announced with the field. */
  error?: ReactNode;
  /** Height. Large (44px) is the default. Use the others in dense places such as toolbars. */
  size?: 'sm' | 'md' | 'lg';
  /** Icon before the text. Decorative: hidden from assistive tech. A search field has one already. */
  icon?: ReactNode;
  /** The input itself, e.g. to move focus to the first field with an error. */
  ref?: Ref<HTMLInputElement>;
}

export type TextInputProps = TextInputOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof TextInputOwnProps>;

// Neither is prose, and a browser's spelling service must never be sent a password that is showing.
const asTyped = { spellCheck: false, autoCorrect: 'off', autoCapitalize: 'none' } as const;

/**
 * Single-line text input with its label, hint and error message. `type="search"` adds a clear
 * button and `type="password"` a button that shows what was typed.
 */
export function TextInput({
  label,
  hint,
  error,
  size = 'lg',
  icon,
  ref,
  id,
  type = 'text',
  className,
  onKeyDown,
  ...rest
}: TextInputProps) {
  const input = useRef<HTMLInputElement>(null);
  const [revealed, setRevealed] = useState(false);

  const editable = !rest.disabled && !rest.readOnly;
  const isSearch = type === 'search';
  const isPassword = type === 'password';
  const leading = icon ?? (isSearch && <Icon name="search" />);

  // Hide a password again on submit, so the browser doesn't remember it as ordinary text.
  useEffect(() => {
    const form = input.current?.form;
    if (!revealed || !form) return;
    const hide = () => setRevealed(false);
    form.addEventListener('submit', hide);
    return () => form.removeEventListener('submit', hide);
  }, [revealed]);

  const setInput = (element: HTMLInputElement | null) => {
    input.current = element;
    if (rest.autoFocus) markAutofocus(element);
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  // Empties the field as if it had been typed, so onChange is called either way it's used.
  const clear = () => {
    const element = input.current;
    if (!element) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(element, '');
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (!isSearch || !editable || event.key !== 'Escape' || event.defaultPrevented) return;
    if (event.nativeEvent.isComposing || !event.currentTarget.value) return;
    // The first Escape clears the search. The next can close the dialog around it.
    event.preventDefault();
    clear();
  };

  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(control) => (
        <div className="pl-text-input__wrap">
          <input
            {...control}
            // Otherwise Firefox and Safari announce an empty required field as invalid from the start.
            aria-invalid={control['aria-invalid'] ?? false}
            {...(isSearch || isPassword ? asTyped : undefined)}
            {...rest}
            // The clear button shows once the placeholder has gone, so there has to be one.
            placeholder={rest.placeholder ?? (isSearch ? ' ' : undefined)}
            ref={setInput}
            type={isPassword && revealed ? 'text' : type}
            className={cx('pl-text-input', size !== 'lg' && `pl-text-input--${size}`, className)}
            onKeyDown={handleKeyDown}
          />
          {leading && (
            <span className="pl-text-input__icon" aria-hidden="true">
              {leading}
            </span>
          )}
          {isSearch && editable && (
            <button
              type="button"
              className="pl-text-input__action pl-text-input__action--clear"
              aria-label="Clear search"
              onClick={clear}
            >
              <Icon name="close" />
            </button>
          )}
          {isPassword && editable && (
            <button
              type="button"
              className="pl-text-input__action"
              // The name stays the same: aria-pressed says whether it's on.
              aria-label="Show password"
              aria-pressed={revealed}
              aria-controls={control.id}
              onClick={() => setRevealed(!revealed)}
            >
              <Icon name={revealed ? 'conceal' : 'reveal'} />
            </button>
          )}
        </div>
      )}
    </Field>
  );
}
