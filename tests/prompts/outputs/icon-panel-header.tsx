// Baseline output for tests/prompts/icon-panel-header.json (written by Claude from pilotlight.md).
import { Button, Icon, Stack } from 'pilotlight';

export function PanelHeader({ onClose }: { onClose: () => void }) {
  return (
    <Stack gap={3}>
      <Stack direction="row" gap={3}>
        <h2>Filters</h2>
        <Button
          variant="secondary"
          size="sm"
          href="https://example.com/help/filters"
          iconEnd={<Icon name="external-link" />}
        >
          Help
        </Button>
        <Button
          variant="tertiary"
          size="sm"
          iconStart={<Icon name="close" />}
          aria-label="Close filters"
          onClick={onClose}
        />
      </Stack>
      <Stack direction="row" gap={2}>
        <Icon name="status-warning" size="md" />
        <span>Some filters are unavailable</span>
      </Stack>
    </Stack>
  );
}
