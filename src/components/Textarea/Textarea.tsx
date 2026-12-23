import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';
import { Field } from '../Field/Field';
import { Icon } from '../Icon/Icon';

interface TextareaOwnProps {
  /** Visible label. Required. */
  label: ReactNode;
  /** Help text under the label, e.g. how much detail to give. */
  hint?: ReactNode;
  /** Error message. Shows the error style and is announced with the field. */
  error?: ReactNode;
  /** Height in lines of text, sized to the answer expected. It grows from here as people type. */
  rows?: number;
  /** Keep the height from `rows` instead of growing. People can drag it taller. */
  fixed?: boolean;
  /** Most characters allowed. Says how many are left, and never cuts off what is typed or pasted. */
  characterLimit?: number;
  /** The textarea itself, e.g. to move focus to the first field with an error. */
  ref?: Ref<HTMLTextAreaElement>;
}

// No maxLength: browsers silently cut off what is pasted past it. Use characterLimit.
export type TextareaProps = TextareaOwnProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof TextareaOwnProps | 'maxLength'>;

const characters = (n: number) =>
  `${n.toLocaleString('en')} ${n === 1 ? 'character' : 'characters'}`;

/** Multi-line text input with its label, hint and error message. Grows with the answer. */
export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 5,
  fixed = false,
  characterLimit,
  ref,
  className,
  onChange,
  ...rest
}: TextareaProps) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const [typed, setTyped] = useState(String(rest.defaultValue ?? '').length);
  const [announced, setAnnounced] = useState('');

  const counts = characterLimit !== undefined && !rest.disabled && !rest.readOnly;
  const left =
    (characterLimit ?? 0) - (rest.value === undefined ? typed : String(rest.value).length);
  const over = counts && left < 0;
  // The limit, until the last fifth of it. A countdown from the first letter is only a distraction.
  const near = counts && left <= characterLimit / 5;
  const count = over
    ? `${characters(-left)} too many`
    : near
      ? `${characters(left)} left`
      : `Up to ${characters(characterLimit ?? 0)}`;

  // Wait for a pause in typing, so a screen reader isn't interrupted by every letter.
  useEffect(() => {
    const timer = setTimeout(
      () => setAnnounced(near && document.activeElement === textarea.current ? count : ''),
      1000,
    );
    return () => clearTimeout(timer);
  }, [near, count]);

  // Resetting a form empties the field without a change event.
  useEffect(() => {
    const form = textarea.current?.form;
    if (!counts || !form) return;
    const recount = () => setTimeout(() => setTyped(textarea.current?.value.length ?? 0));
    form.addEventListener('reset', recount);
    return () => form.removeEventListener('reset', recount);
  }, [counts]);

  const setTextarea = (element: HTMLTextAreaElement | null) => {
    textarea.current = element;
    if (rest.autoFocus) markAutofocus(element);
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setTyped(event.target.value.length);
    onChange?.(event);
  };

  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(control) => {
        const countId = `${control.id}-count`;
        return (
          <>
            <textarea
              {...control}
              aria-describedby={cx(control['aria-describedby'], counts && countId) || undefined}
              // Otherwise Firefox and Safari announce an empty required field as invalid from the start.
              aria-invalid={control['aria-invalid'] || over}
              {...rest}
              ref={setTextarea}
              rows={rows}
              className={cx('pl-textarea', fixed && 'pl-textarea--fixed', className)}
              onChange={handleChange}
            />
            {counts && (
              <p
                className={cx('pl-textarea__count', over && 'pl-textarea__count--over')}
                id={countId}
              >
                {over && <Icon name="status-danger" className="pl-textarea__count-icon" />}
                <span>{count}</span>
              </p>
            )}
            {counts && (
              <span className="pl-visually-hidden" aria-live="polite">
                {announced}
              </span>
            )}
          </>
        );
      }}
    </Field>
  );
}
