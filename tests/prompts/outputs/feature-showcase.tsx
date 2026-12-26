// Baseline output for tests/prompts/feature-showcase.json (written by Claude from parley.md).
import { Showcase, Stack, Switch, TextInput } from 'parley';

export function TryIt() {
  return (
    <Stack as="section" gap={6} aria-labelledby="try-title">
      <h2 id="try-title">Try it</h2>
      <Showcase
        size="lg"
        items={[
          {
            title: 'Name your workspace',
            example: <TextInput label="Workspace name" />,
            text: 'Pick something your team will recognise. You can change it later.',
          },
          {
            title: 'Hear from us once a week',
            example: <Switch label="Weekly summary" />,
            align: 'center',
            text: 'Turn on a short email about what changed.',
          },
        ]}
      />
    </Stack>
  );
}
