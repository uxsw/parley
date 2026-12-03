import { Button, Stack } from '../../src';

export function App() {
  return (
    <Stack as="main" gap={8} className="playground">
      <Stack gap={3}>
        <h1>Pilotlight playground</h1>
        <p>Components get tested together here as they are built.</p>
      </Stack>
      <Stack data-surface="subtle" gap={6} className="playground__panel">
        <h2>Ready to apply?</h2>
        <p>It takes about 10 minutes. You can save your progress and come back later.</p>
        <Stack direction="row" gap={3}>
          <Button>Start now</Button>
          <Button variant="secondary">Check eligibility</Button>
          <Button variant="tertiary">Not now</Button>
        </Stack>
      </Stack>
      <Stack data-surface="inverse" gap={6} className="playground__panel">
        <h2>Inverse surface</h2>
        <Stack direction="row" gap={3}>
          <Button shape="round">Get started</Button>
          <Button shape="round" variant="secondary">
            Learn more
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
