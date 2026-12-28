import type { ReactNode } from 'react';
import { AiLabel, Skeleton } from '../../src';

export interface AiAnswerProps {
  title?: ReactNode;
  headingLevel?: 2 | 3 | 4;
  /**
   * waiting: nothing written yet. writing: words are arriving. done: finished.
   * stopped: the person stopped it, and what was written stays.
   */
  status: 'waiting' | 'writing' | 'done' | 'stopped';
  /** Shown while waiting. */
  waitingText?: ReactNode;
  /** The reminder under the answer. There from the first word, not only at the end. */
  note?: ReactNode;
  /** What pressing the AI label explains: how the answer was made, and from what. */
  about: ReactNode;
  /** The answer so far. */
  children?: ReactNode;
}

/** Something AI wrote. Labelled from the start, with a reminder that it can be wrong. */
export function AiAnswer({
  title = 'Answer',
  headingLevel = 3,
  status,
  waitingText = 'AI is writing an answer…',
  note = 'Written by AI. It can be wrong, so check anything important.',
  about,
  children,
}: AiAnswerProps) {
  const Heading = `h${headingLevel}` as const;
  const empty = !children;
  return (
    <div className="pl-ai-answer" aria-busy={status === 'waiting' || status === 'writing'}>
      <div className="pl-ai-answer__header">
        <Heading>{title}</Heading>
        <AiLabel label="AI: about this answer">{about}</AiLabel>
      </div>
      <div className="pl-ai-answer__content">{status === 'waiting' ? <Skeleton /> : children}</div>
      {/* The words under the answer change, but there is always one line, so nothing jumps. */}
      {status === 'waiting' ? (
        <p className="pl-ai-answer__note">{waitingText}</p>
      ) : (
        <>
          {status === 'stopped' && (
            <p className="pl-ai-answer__note">
              {empty ? 'Stopped before anything was written.' : 'You stopped this answer.'}
            </p>
          )}
          {!empty && <p className="pl-ai-answer__note">{note}</p>}
        </>
      )}
    </div>
  );
}
