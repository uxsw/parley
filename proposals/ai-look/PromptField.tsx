import { type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from 'react';
import { ArrowUp, StopFilledAlt } from '@carbon/icons-react';
import { Button } from '../../src';
import { Field } from '../../src/components/Field/Field';
import { cx } from '../../src/utils/cx';
import { AiMark } from './AiLabel';

export interface PromptFieldProps {
  /** Visible label. Required. */
  label: ReactNode;
  /** Says in words that AI answers. Always shown: the gradient and the letters AI aren't enough. */
  hint?: ReactNode;
  /** Error message. Takes the place of the gradient. */
  error?: ReactNode;
  value: string;
  onValueChange: (value: string) => void;
  /** Called with the question, from Enter or the send button. Called when it's empty too. */
  onSubmit: (value: string) => void;
  /** AI is working on an answer. The edge moves, and the send button becomes Stop. */
  working?: boolean;
  /** Called by the stop button. */
  onStop?: () => void;
  placeholder?: string;
  /** What screen readers hear for the send button. */
  sendLabel?: string;
  stopLabel?: string;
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
  onSubmit,
  working = false,
  onStop,
  placeholder,
  sendLabel = 'Send question',
  stopLabel = 'Stop writing',
  ref,
}: PromptFieldProps) {
  const send = () => {
    if (!working) onSubmit(value);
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
    if (working) onStop?.();
    else send();
  };

  return (
    <Field label={label} hint={hint} error={error}>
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
            rows={1}
            value={value}
            placeholder={placeholder}
            autoComplete="off"
            enterKeyHint="send"
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <span className="pl-prompt-field__mark">
            <AiMark />
          </span>
          <span className="pl-prompt-field__action">
            <Button
              shape="round"
              iconStart={working ? <StopFilledAlt /> : <ArrowUp />}
              aria-label={working ? stopLabel : sendLabel}
              onClick={onPress}
            />
          </span>
        </div>
      )}
    </Field>
  );
}
