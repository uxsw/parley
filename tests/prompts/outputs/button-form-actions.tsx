// Baseline output for tests/prompts/button-form-actions.json (written by Claude from pilotlight.md).
import { Button, Stack } from 'pilotlight';

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export function FormActions({
  onSave,
  onCancel,
  onAdd,
}: {
  onSave: () => void;
  onCancel: () => void;
  onAdd: () => void;
}) {
  return (
    <Stack data-surface="subtle" direction="row" gap={3} className="form-actions">
      <Button type="submit" onClick={onSave}>
        Save and continue
      </Button>
      <Button variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button
        shape="round"
        variant="secondary"
        iconStart={<PlusIcon />}
        aria-label="Add another item"
        onClick={onAdd}
      />
    </Stack>
  );
}
