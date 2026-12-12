import type { ReactNode, TextareaHTMLAttributes } from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';
import { Field } from '../Field/Field';

interface TextareaOwnProps {
  /** Visible label. Required. */
  label: ReactNode;
  /** Help text under the label, e.g. how much detail to give. */
  hint?: ReactNode;
  /** Error message. Shows the error style and is announced with the field. */
  error?: ReactNode;
}

export type TextareaProps = TextareaOwnProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof TextareaOwnProps>;

/** Multi-line text input with its label, hint and error message. */
export function Textarea({ label, hint, error, id, rows = 5, className, ...rest }: TextareaProps) {
  return (
    <Field label={label} hint={hint} error={error} id={id}>
      {(control) => (
        <textarea
          ref={rest.autoFocus ? markAutofocus : undefined}
          rows={rows}
          className={cx('pl-textarea', className)}
          {...control}
          {...rest}
        />
      )}
    </Field>
  );
}
