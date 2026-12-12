import type { InputHTMLAttributes, ReactNode } from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';
import { Field } from '../Field/Field';

interface TextInputOwnProps {
  /** Visible label. Required. */
  label: ReactNode;
  /** Help text under the label, e.g. the format expected. */
  hint?: ReactNode;
  /** Error message. Shows the error style and is announced with the field. */
  error?: ReactNode;
  /** Height and text size. Match the size of nearby buttons. */
  size?: 'sm' | 'md' | 'lg';
}

export type TextInputProps = TextInputOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof TextInputOwnProps>;

/** Single-line text input with its label, hint and error message. */
export function TextInput({
  label,
  hint,
  error,
  size = 'md',
  id,
  type = 'text',
  className,
  ...rest
}: TextInputProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(control) => (
        <input
          ref={rest.autoFocus ? markAutofocus : undefined}
          type={type}
          className={cx('pl-text-input', size !== 'md' && `pl-text-input--${size}`, className)}
          {...control}
          {...rest}
        />
      )}
    </Field>
  );
}
