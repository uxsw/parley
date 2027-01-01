import { useState } from 'react';
import {
  Button,
  Dialog,
  Frame,
  Stack,
  Switch,
  Table,
  TableCell,
  TableHeader,
  TextInput,
} from '../../../src';

/** Three things that speak: a field while it's your turn, a button, and the dialog it opens. */
export function Beaks() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Frame size="lg">
      <Stack gap={4}>
        <TextInput label="Draft title" autoComplete="off" />
        <Stack direction="row" gap={3}>
          <Button variant="secondary" onClick={() => setOpen(true)}>
            Delete draft
          </Button>
        </Stack>
      </Stack>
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
    </Frame>
  );
}

/** An eye, which blinks when it's changed. */
export const Eye = () => (
  <Frame size="lg" align="center">
    <Switch label="Email me updates" />
  </Frame>
);

// From ds-inspection/evaluations/, which is working notes, so it isn't in the repo.
const runs = [
  { run: 'First', verdict: 'FAIL', score: '82.4 to 89.8', ring: '1.34:1' },
  { run: 'Second', verdict: 'PASS', score: '89.3 to 96.8', ring: '3.84:1' },
];

/** Table's own verdicts, in a Table. */
export const Verdicts = () => (
  <Table caption="Table’s evaluations, 1 January 2027">
    <thead>
      <tr>
        <TableHeader>Evaluation</TableHeader>
        <TableHeader>Verdict</TableHeader>
        <TableHeader numeric>Score</TableHeader>
        <TableHeader numeric>Focus ring, needs 3:1</TableHeader>
      </tr>
    </thead>
    <tbody>
      {runs.map(({ run, verdict, score, ring }) => (
        <tr key={run}>
          <TableHeader scope="row">{run}</TableHeader>
          <TableCell>{verdict}</TableCell>
          <TableCell numeric>{score}</TableCell>
          <TableCell numeric>{ring}</TableCell>
        </tr>
      ))}
    </tbody>
  </Table>
);
