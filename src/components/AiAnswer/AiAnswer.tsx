import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { AiLabel } from '../AiLabel/AiLabel';
import { Icon } from '../Icon/Icon';
import { Skeleton } from '../Skeleton/Skeleton';

export type AiAnswerStatus = 'waiting' | 'writing' | 'done' | 'stopped' | 'failed';

interface AiAnswerOwnProps {
  /**
   * waiting: no words yet. writing: words are arriving. done: finished. stopped: the person stopped it.
   * failed: something went wrong. What was already written stays in the last two.
   */
  status: AiAnswerStatus;
  /** What pressing the AI label explains: what AI did, and from what. A sentence or two. */
  about: ReactNode;
  /** What AI wrote so far, as paragraphs, lists and inline code. */
  children?: ReactNode;
  /** Heading. */
  title?: ReactNode;
  /** Heading level for the title, to fit the page outline. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** What screen readers hear for the AI label. Start with "AI", because that's what people see. */
  aboutLabel?: string;
  /** The reminder under the answer, from its first word. Say what to check it against, if you can. */
  note?: ReactNode;
  /** Shown while waiting. */
  waitingText?: ReactNode;
  /** Shown when the person stopped it. */
  stoppedText?: ReactNode;
  /** Shown when something went wrong. */
  failedText?: ReactNode;
}

export type AiAnswerProps = AiAnswerOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof AiAnswerOwnProps>;

/** Something AI wrote. Labelled from the start, with a reminder that it can be wrong. */
export function AiAnswer({
  status,
  about,
  children,
  title = 'Answer',
  headingLevel = 3,
  aboutLabel = 'AI: about this answer',
  note = 'Written by AI. It can be wrong, so check anything important.',
  waitingText = 'AI is writing an answer…',
  stoppedText = 'You stopped this answer.',
  failedText = 'Something went wrong, so this answer isn’t finished.',
  className,
  ...rest
}: AiAnswerProps) {
  const Heading = `h${headingLevel}` as const;
  const busy = status === 'waiting' || status === 'writing';
  // Counts what's there, so the page can set writing before the first word without leaving a gap.
  const written = status !== 'waiting' && Children.toArray(children).length > 0;

  return (
    <div className={cx('pl-ai-answer', className)} {...rest}>
      <div className="pl-ai-answer__header">
        <Heading className="pl-ai-answer__title">{title}</Heading>
        <AiLabel label={aboutLabel}>{about}</AiLabel>
      </div>
      {(busy || written) && (
        <div className="pl-ai-answer__content" aria-busy={busy}>
          {written ? children : <Skeleton lines={3} />}
        </div>
      )}
      {busy && !written && <p className="pl-ai-answer__note">{waitingText}</p>}
      {status === 'stopped' && <p className="pl-ai-answer__note">{stoppedText}</p>}
      {status === 'failed' && (
        <p className="pl-ai-answer__note pl-ai-answer__note--failed">
          <Icon name="status-danger" className="pl-ai-answer__failed-icon" />
          <span>{failedText}</span>
        </p>
      )}
      {written && <p className="pl-ai-answer__note">{note}</p>}
    </div>
  );
}
