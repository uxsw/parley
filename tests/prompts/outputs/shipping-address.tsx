// Baseline output for tests/prompts/shipping-address.json (written by Claude from parley.md).
import { Button, Combobox, Select, Stack, type ComboboxOption } from 'parley';

export function DeliveryForm({ countries }: { countries: ComboboxOption[] }) {
  return (
    <form>
      <Stack gap={6}>
        <Combobox
          label="Country"
          name="country"
          placeholder="Search countries"
          options={countries}
        />
        <Select
          label="Delivery time"
          name="time"
          placeholder="Choose a time"
          options={[
            {
              label: 'Morning',
              options: [
                { value: '8', label: '8am to 9am', description: '£6' },
                { value: '9', label: '9am to 10am', description: '£5' },
                { value: '10', label: '10am to 11am', description: '£4' },
              ],
            },
            {
              label: 'Afternoon',
              options: [
                { value: '13', label: '1pm to 2pm', description: '£3' },
                { value: '14', label: '2pm to 3pm', description: '£3' },
                { value: '15', label: '3pm to 4pm', description: '£4' },
                { value: '16', label: '4pm to 5pm', description: '£5' },
              ],
            },
          ]}
        />
        <Stack direction="row" gap={3}>
          <Button type="submit">Continue</Button>
        </Stack>
      </Stack>
    </form>
  );
}
