import { Button, Field, Fieldset, Stack, TextInput } from 'parley';

export function NewStarterForm() {
  return (
    <form method="post">
      <Stack gap={6}>
        <Field label="Start date" hint="The first day of your new job">
          {(control) => (
            <input className="pl-text-input" type="date" name="start-date" required {...control} />
          )}
        </Field>
        <Fieldset legend="What is your home address?">
          <TextInput
            label="Address line 1"
            name="address-line1"
            autoComplete="address-line1"
            required
          />
          <TextInput label="Town or city" name="city" autoComplete="address-level2" required />
          <TextInput label="Postcode" name="postcode" autoComplete="postal-code" required />
        </Fieldset>
        <Stack direction="row">
          <Button type="submit">Continue</Button>
        </Stack>
      </Stack>
    </form>
  );
}
