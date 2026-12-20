// Baseline output for tests/prompts/feedback-form.json (written by Claude from parley.md).
import { Button, Stack, Textarea } from 'parley';

export function FeedbackForm() {
  return (
    <form>
      <Stack gap={6}>
        <Textarea label="What went well?" name="well" rows={2} />
        <Textarea
          label="What could be better?"
          name="better"
          hint="Tell us what you were trying to do"
          rows={6}
          characterLimit={1000}
        />
        <Stack direction="row">
          <Button type="submit">Send feedback</Button>
        </Stack>
      </Stack>
    </form>
  );
}
