// Baseline output for tests/prompts/key-figures.json (written by Claude from parley.md).
import { Stack, Stat, StatGroup } from 'parley';

export function KeyFigures() {
  return (
    <Stack as="section" aria-labelledby="key-figures">
      <h2 id="key-figures">This month</h2>
      <StatGroup aria-labelledby="key-figures">
        <Stat figure="214" label="claims this month" href="/claims" />
        <Stat figure="3" label="claims are late" href="/claims/late" />
        <Stat figure="£8,420" label="waiting to be paid" href="/payments" />
        <Stat figure="34" label="of 40 seats used" href="/seats" />
      </StatGroup>
    </Stack>
  );
}
