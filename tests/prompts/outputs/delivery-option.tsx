// Baseline output for tests/prompts/delivery-option.json (written by Claude from parley.md).
import { useRef, useState, type FormEvent } from 'react';
import { Button, RadioGroup, Stack } from 'parley';

export function DeliveryOption() {
  const delivery = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();

  const submit = (event: FormEvent) => {
    if (value) return;
    event.preventDefault();
    setError('Select a delivery option');
    delivery.current?.focus();
  };

  return (
    <form method="post" noValidate onSubmit={submit}>
      <Stack gap={6}>
        <RadioGroup
          ref={delivery}
          legend="How should we deliver your order?"
          name="delivery"
          required
          error={error}
          value={value}
          onValueChange={(next) => {
            setValue(next);
            setError(undefined);
          }}
          options={[
            { value: 'standard', label: 'Standard', hint: '3 to 5 working days, free' },
            { value: 'express', label: 'Express', hint: 'Next working day, £6' },
          ]}
        />
        <Button type="submit" size="lg">
          Continue
        </Button>
      </Stack>
    </form>
  );
}
