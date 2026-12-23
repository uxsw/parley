import { useState, type FormEvent } from 'react';
import { Button, Dialog, Select, Stack, TextInput } from 'parley';

export function EditMember({ onSave }: { onSave: (details: FormData) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const close = () => setOpen(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    await onSave(new FormData(event.currentTarget));
    setSaving(false);
    close();
  }

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Edit
      </Button>
      <Dialog
        open={open}
        onClose={close}
        busy={saving}
        closeOnBackdrop={false}
        title="Edit team member"
        footer={
          <>
            <Button
              variant="secondary"
              aria-disabled={saving || undefined}
              onClick={() => !saving && close()}
            >
              Cancel
            </Button>
            <Button type="submit" form="edit-member">
              {saving ? 'Saving…' : 'Save changes'}
            </Button>
          </>
        }
      >
        <Stack as="form" id="edit-member" onSubmit={save}>
          <TextInput label="Name" name="name" autoComplete="name" autoFocus />
          <Select
            label="Role"
            name="role"
            defaultValue="viewer"
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'editor', label: 'Editor' },
              { value: 'viewer', label: 'Viewer' },
            ]}
          />
        </Stack>
      </Dialog>
    </>
  );
}
