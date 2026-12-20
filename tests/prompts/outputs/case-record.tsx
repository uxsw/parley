// Baseline output for tests/prompts/case-record.json (written by Claude from parley.md).
import { Stack, Tabs, TextInput } from 'parley';

export function CaseRecord() {
  return (
    <Tabs
      label="Case record"
      keepMounted
      items={[
        {
          value: 'details',
          label: 'Details',
          content: (
            <Stack gap={6}>
              <TextInput label="Display name" name="displayName" autoComplete="name" />
              <TextInput label="Phone number" name="phone" type="tel" autoComplete="tel" />
            </Stack>
          ),
        },
        { value: 'documents', label: 'Documents', count: 12, content: <p>Twelve documents.</p> },
        { value: 'comments', label: 'Comments', count: 3, content: <p>Three comments.</p> },
      ]}
    />
  );
}
