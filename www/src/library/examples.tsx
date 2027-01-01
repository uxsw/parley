import { useState, type ReactNode } from 'react';
import {
  Accordion,
  AccordionItem,
  AiAnswer,
  AiLabel,
  Alert,
  Button,
  Card,
  Checkbox,
  Combobox,
  Dialog,
  Fieldset,
  Icon,
  Link,
  Menu,
  PromptField,
  RadioGroup,
  Select,
  Skeleton,
  Stack,
  Switch,
  Table,
  TableCell,
  TableHeader,
  Tabs,
  Textarea,
  TextInput,
} from '../../../src';

function DeleteDraft() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Delete draft
      </Button>
      <Dialog
        role="alertdialog"
        title="Delete this draft?"
        open={open}
        onClose={close}
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep draft
            </Button>
            <Button variant="danger" onClick={close}>
              Delete draft
            </Button>
          </>
        }
      >
        <p>It’s only an example, so nothing will be deleted.</p>
      </Dialog>
    </>
  );
}

function Question() {
  const [value, setValue] = useState('');
  return (
    <PromptField
      label="Ask about this report"
      hint="AI answers from the figures in it."
      value={value}
      onValueChange={setValue}
      onSend={() => setValue('')}
      onStop={() => {}}
    />
  );
}

/** A working example of each component that has something to try. The rest are listed in words. */
export const examples: Record<string, { example: ReactNode; align?: 'center' }> = {
  Button: {
    example: (
      <Stack direction="row" gap={3}>
        <Button>Publish</Button>
        <Button variant="secondary">Preview</Button>
      </Stack>
    ),
  },
  Menu: {
    example: (
      <Menu
        trigger={
          <Button variant="secondary" iconEnd={<Icon name="chevron-down" />}>
            Actions
          </Button>
        }
        items={[{ label: 'Rename' }, { label: 'Duplicate' }, { label: 'Archive' }]}
      />
    ),
    align: 'center',
  },
  Tabs: {
    example: (
      <Tabs
        label="Example"
        items={[
          { value: 'a', label: 'Overview', content: <p>What it’s for.</p> },
          { value: 'b', label: 'Usage', content: <p>How to use it well.</p> },
        ]}
      />
    ),
  },
  Link: {
    example: (
      <p>
        Read <Link href="#checks">what every component comes with</Link>.
      </p>
    ),
  },
  TextInput: { example: <TextInput label="Project name" placeholder="Try typing here" /> },
  Select: {
    example: (
      <Select
        label="Remind me"
        defaultValue="week"
        options={[
          { value: 'day', label: 'Every day' },
          { value: 'week', label: 'Every week' },
          { value: 'month', label: 'Every month' },
        ]}
      />
    ),
  },
  Combobox: {
    example: (
      <Combobox
        label="Country"
        placeholder="Search countries"
        options={[
          { value: 'br', label: 'Brazil' },
          { value: 'ca', label: 'Canada' },
          { value: 'in', label: 'India' },
          { value: 'ie', label: 'Ireland' },
          { value: 'jp', label: 'Japan' },
          { value: 'ke', label: 'Kenya' },
          { value: 'gb', label: 'United Kingdom' },
        ]}
      />
    ),
  },
  Textarea: { example: <Textarea label="Notes" rows={2} characterLimit={200} /> },
  RadioGroup: {
    example: (
      <RadioGroup
        legend="Spacing"
        name="spacing"
        defaultValue="cosy"
        options={[
          { value: 'tight', label: 'Tight' },
          { value: 'cosy', label: 'Comfortable' },
        ]}
      />
    ),
  },
  Checkbox: {
    example: (
      <Stack gap={3}>
        <Checkbox label="Works by keyboard" defaultChecked />
        <Checkbox label="Works at 200% zoom" />
      </Stack>
    ),
  },
  Switch: {
    example: (
      <Stack gap={3}>
        <Switch label="Email me updates" defaultChecked />
        <Switch label="Weekly summary" />
      </Stack>
    ),
  },
  Fieldset: {
    example: (
      <Fieldset legend="Send it to">
        <Checkbox label="My team" defaultChecked />
        <Checkbox label="Everyone" />
      </Fieldset>
    ),
  },
  Table: {
    example: (
      <Table caption="Bookings this week">
        <thead>
          <tr>
            <TableHeader>Room</TableHeader>
            <TableHeader numeric>People</TableHeader>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TableHeader scope="row">Library</TableHeader>
            <TableCell numeric>12</TableCell>
          </tr>
          <tr>
            <TableHeader scope="row">Studio</TableHeader>
            <TableCell numeric>6</TableCell>
          </tr>
        </tbody>
      </Table>
    ),
  },
  Accordion: {
    example: (
      <Accordion>
        <AccordionItem title="Changing a delivery date">
          <p>You can change it until the day before.</p>
        </AccordionItem>
        <AccordionItem title="Returning something">
          <p>Send it back within 30 days.</p>
        </AccordionItem>
      </Accordion>
    ),
  },
  Card: {
    example: (
      <Card title="Design review" as="div">
        <p>Thursday at 2pm, in the Studio.</p>
      </Card>
    ),
  },
  Alert: {
    example: (
      <Alert variant="success" title="Changes saved">
        Your page is up to date.
      </Alert>
    ),
  },
  Dialog: { example: <DeleteDraft />, align: 'center' },
  Skeleton: { example: <Skeleton lines={3} /> },
  PromptField: { example: <Question /> },
  AiAnswer: {
    example: (
      <AiAnswer status="done" about="An example answer, written for this page.">
        <p>Most bookings this week are for the Library.</p>
      </AiAnswer>
    ),
  },
  AiLabel: {
    example: (
      <AiLabel>AI wrote this summary from the report. Check it before you share it.</AiLabel>
    ),
    align: 'center',
  },
};
