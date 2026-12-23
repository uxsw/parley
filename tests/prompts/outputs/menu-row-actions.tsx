import { useState } from 'react';
import { Button, Dialog, Icon, Menu } from '../../../src';

export function FileActions({
  name,
  onRename,
  onDuplicate,
  onDelete,
}: {
  name: string;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const close = () => setConfirming(false);
  return (
    <>
      <Menu
        size="sm"
        align="end"
        trigger={
          <Button
            variant="tertiary"
            size="sm"
            iconStart={<Icon name="more" />}
            aria-label={`More actions for ${name}`}
          />
        }
        items={[
          {
            items: [
              { label: 'Rename', onSelect: onRename },
              { label: 'Duplicate', onSelect: onDuplicate },
            ],
          },
          {
            items: [
              { label: 'Delete file', variant: 'danger', onSelect: () => setConfirming(true) },
            ],
          },
        ]}
      />
      <Dialog
        open={confirming}
        onClose={close}
        role="alertdialog"
        size="sm"
        title="Delete this file?"
        footer={
          <>
            <Button variant="secondary" autoFocus onClick={close}>
              Keep file
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                onDelete();
                close();
              }}
            >
              Delete file
            </Button>
          </>
        }
      >
        <p>{name} is deleted for everyone. You can’t undo this.</p>
      </Dialog>
    </>
  );
}
