// Baseline output for tests/prompts/settings-controls.json (written by Claude from pilotlight.md).
import { useState } from 'react';
import { Button, CheckboxGroup, Dialog, RadioGroup, Select, Stack, Switch } from 'pilotlight';

export function NotificationSettings({ onReset }: { onReset: () => void }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <Stack gap={6}>
      <Switch label="Email notifications" name="email" defaultChecked />
      <CheckboxGroup
        legend="Which topics do you want to hear about?"
        hint="Select all that apply"
        name="topics"
        options={[
          { value: 'deadlines', label: 'Deadlines' },
          { value: 'changes', label: 'Changes' },
          { value: 'news', label: 'News' },
        ]}
      />
      <RadioGroup
        legend="Can we contact you by phone?"
        name="phone"
        inline
        options={[
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ]}
      />
      <Select
        label="Preferred language"
        name="language"
        placeholder="Choose a language"
        options={[
          { value: 'en', label: 'English' },
          { value: 'cy', label: 'Welsh' },
          { value: 'gd', label: 'Gaelic' },
        ]}
      />
      <Stack direction="row" gap={3}>
        <Button variant="secondary" onClick={() => setConfirming(true)}>
          Reset settings
        </Button>
      </Stack>
      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Reset your settings?"
        size="sm"
        footer={
          <Stack direction="row" gap={3}>
            <Button
              onClick={() => {
                onReset();
                setConfirming(false);
              }}
            >
              Reset
            </Button>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </Stack>
        }
      >
        <p>Your notification and language choices will go back to the defaults.</p>
      </Dialog>
    </Stack>
  );
}
