// Baseline output for tests/prompts/ai-answer-stages.json (written by Claude from parley.md).
import { AiAnswer, Stack, type AiAnswerStatus } from 'parley';

interface ContractAnswerProps {
  paragraphs: string[];
  writing: boolean;
  stopped: boolean;
  failed: boolean;
}

const ANNOUNCEMENTS: Record<AiAnswerStatus, string> = {
  waiting: 'AI is writing an answer…',
  writing: 'AI is writing an answer…',
  done: 'Answer ready.',
  stopped: 'Stopped.',
  failed: 'Something went wrong, so the answer isn’t finished.',
};

export function ContractAnswer({ paragraphs, writing, stopped, failed }: ContractAnswerProps) {
  let status: AiAnswerStatus = 'done';
  if (failed) status = 'failed';
  else if (stopped) status = 'stopped';
  else if (writing) status = paragraphs.length ? 'writing' : 'waiting';

  return (
    <Stack gap={4}>
      <p className="pl-visually-hidden" role="status">
        {ANNOUNCEMENTS[status]}
      </p>
      <AiAnswer
        status={status}
        about={<p>AI wrote this from the contract you uploaded. No lawyer has checked it.</p>}
        note="Written by AI. It can be wrong, so check it against the contract before you rely on it."
      >
        {paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </AiAnswer>
    </Stack>
  );
}
