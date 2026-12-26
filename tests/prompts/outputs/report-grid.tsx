// Baseline output for tests/prompts/report-grid.json (written by Claude from parley.md).
import { Card, Grid, Stack } from 'parley';

const reports = [
  { title: 'Monthly revenue', text: 'Income by product and region.', href: '/reports/revenue' },
  { title: 'Team activity', text: 'Who has been working on what.', href: '/reports/activity' },
  { title: 'Renewals', text: 'Contracts that end this quarter.', href: '/reports/renewals' },
  { title: 'Support', text: 'How quickly requests are answered.', href: '/reports/support' },
  { title: 'Sign-ups', text: 'New customers, week by week.', href: '/reports/sign-ups' },
  { title: 'Refunds', text: 'What was refunded, and why.', href: '/reports/refunds' },
];

export function Reports() {
  return (
    <Stack as="section" gap={6} aria-labelledby="reports-title">
      <h2 id="reports-title">Reports</h2>
      <Grid as="ul">
        {reports.map(({ title, text, href }) => (
          <Card key={href} as="li" title={title} href={href}>
            <p>{text}</p>
          </Card>
        ))}
      </Grid>
    </Stack>
  );
}
