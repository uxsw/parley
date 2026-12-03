import { Stack } from '../../src/components/Stack/Stack';

export function App() {
  return (
    <Stack as="main" gap={8} className="playground">
      <h1>Pilotlight playground</h1>
      <p>Components get tested together here as they are built.</p>
      <Stack data-surface="inverse" gap={4} className="playground__panel">
        <h2>Inverse surface</h2>
        <p>
          Same CSS, outside Storybook. <a href="#top">A link</a>.
        </p>
        <div className="pl-pipeline-check">
          <p className="pl-pipeline-check__title">Pipeline check</p>
        </div>
      </Stack>
    </Stack>
  );
}
