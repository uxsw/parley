// Baseline output for tests/prompts/ai-summary.json (written by Claude from parley.md).
import { AiLabel, Stack } from 'parley';

export function MonthlySummary({ summary }: { summary: string }) {
  return (
    <Stack as="section" gap={3} aria-labelledby="month-title">
      <Stack direction="row" gap={3} align="center">
        <h2 id="month-title">This month</h2>
        <AiLabel label="AI: about this summary">
          <p>AI wrote this from this month’s customer reviews. No one has checked it.</p>
        </AiLabel>
      </Stack>
      <p>{summary}</p>
      <p>Written by AI. It can be wrong, so check the reviews before you act on it.</p>
    </Stack>
  );
}
