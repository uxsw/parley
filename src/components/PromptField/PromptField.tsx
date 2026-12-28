import { type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from 'react';
import { cx } from '../../utils/cx';
import { AiLabel } from '../AiLabel/AiLabel';
import { Field } from '../Field/Field';
import { Icon } from '../Icon/Icon';

export interface PromptFieldProps {
  /** Visible label. Required. */
  label: ReactNode;
  /** Says in words that AI answers. Always shown: the gradient and the letters AI aren't enough. */
  hint?: ReactNode;
  /** Error message. Takes the place of the gradient. */
  error?: ReactNode;
  /** The question. */
  value: string;
  onValueChange: (value: string) => void;
  /** Called with the question, from Enter or the send button. Called when it's empty too. */
  onSend: (value: string) => void;
  /** AI is working on an answer. The edge moves, and the send button becomes Stop. */
  working?: boolean;
  /** Called by the stop button. Required, because people must always be able to stop AI. */
  onStop: () => void;
  placeholder?: string;
  /** What screen readers hear for the send button. */
  sendLabel?: string;
  /** What screen readers hear for the same button while AI is working. */
  stopLabel?: string;
  name?: string;
  id?: string;
  className?: string;
  /** The text box itself, e.g. to move focus to it when there's an error. */
  ref?: Ref<HTMLTextAreaElement>;
}

/** Where people ask AI something. Enter sends, and Shift and Enter starts a new line. */
export function PromptField({
  label,
  hint = 'AI writes the answers, and it can get things wrong.',
  error,
  value,
  onValueChange,
  onSend,
  working = false,
  onStop,
  placeholder,
  sendLabel = 'Send question',
  stopLabel = 'Stop writing',
  name,
  id,
  className,
  ref,
}: PromptFieldProps) {
  const send = () => {
    if (!working) onSend(value);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey) return;
    // Enter also accepts a word when typing Japanese or Chinese. Safari only shows that as code 229.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (!event.repeat) send();
  };

  // One button, so focus stays on it when it changes. The second press of a double click is ignored,
  // or it would stop the answer it had just asked for.
  const onPress = (event: MouseEvent) => {
    if (event.detail > 1) return;
    if (working) onStop();
    else send();
  };

  return (
    <Field label={label} hint={hint} error={error} id={id} className={className}>
      {(control) => (
        <div
          className={cx(
            'pl-prompt-field',
            working && 'pl-prompt-field--working',
            Boolean(error) && 'pl-prompt-field--error',
          )}
        >
          <textarea
            {...control}
            ref={ref}
            className="pl-prompt-field__input"
            name={name}
            rows={1}
            value={value}
            placeholder={placeholder}
            autoComplete="off"
            enterKeyHint="send"
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <span className="pl-prompt-field__mark" aria-hidden="true">
            <AiLabel className="pl-prompt-field__letters" />
          </span>
          <button
            type="button"
            className="pl-prompt-field__send"
            aria-label={working ? stopLabel : sendLabel}
            onClick={onPress}
          >
            <Icon name={working ? 'stop' : 'send'} size="md" />
          </button>
        </div>
      )}
    </Field>
  );
}
