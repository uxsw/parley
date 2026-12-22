// Baseline output for tests/prompts/help-links.json (written by Claude from parley.md).
import { Link, Stack } from 'parley';

export function HelpLinks() {
  return (
    <Stack gap={6}>
      <nav aria-label="Help">
        <Stack gap={3}>
          <Link href="/help/billing">Billing</Link>
          <Link href="/help/refunds" aria-current="page">
            Refunds
          </Link>
          <Link href="/help/your-data">Your data</Link>
        </Stack>
      </nav>
      <Stack gap={3}>
        <p>
          To claim by post, fill in the{' '}
          <Link href="/refund-form.pdf" download>
            refund form (PDF, 120KB)
          </Link>
          .
        </p>
        <p>
          If you get stuck, email <Link href="mailto:support@example.com">support@example.com</Link>
          .
        </p>
        <p>
          Before you send your claim, check the{' '}
          <Link href="https://regulator.example.org/refunds" external>
            regulator’s guidance on refunds
          </Link>
          .
        </p>
      </Stack>
    </Stack>
  );
}
