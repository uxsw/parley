import { useState } from 'react';
import { Button, Dialog, Stack } from 'parley';

export function RevokeKey() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="tertiary" size="sm" onClick={() => setOpen(true)}>
        Revoke
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Revoke this key?"
        size="sm"
        footer={
          <Stack direction="row" gap={3}>
            <Button variant="danger" onClick={close}>
              Revoke key
            </Button>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep key
            </Button>
          </Stack>
        }
      >
        <p>Requests signed with this key will fail straight away. You can’t undo this.</p>
      </Dialog>
    </>
  );
}
