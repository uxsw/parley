import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';

export interface DialogProps {
  /** Whether the dialog is open. */
  open: boolean;
  /** Called when the dialog closes: close button, Escape key or a click on the backdrop. */
  onClose: () => void;
  /** Dialog heading. Also its accessible name. */
  title: ReactNode;
  children?: ReactNode;
  /** Actions at the bottom, usually a primary and a secondary Button. */
  footer?: ReactNode;
  /** Width. md (32rem) by default. */
  size?: 'sm' | 'md' | 'lg';
  /** Label for the close button, for screen readers. */
  closeLabel?: string;
  /** Close when the backdrop is clicked. Turn off for dialogs where input could be lost. */
  closeOnBackdrop?: boolean;
}

/**
 * A modal window for a short, focused task or decision. Uses a native <dialog> with showModal(),
 * which traps focus, makes the page behind inert, closes on Escape and returns focus afterwards.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  closeLabel = 'Close',
  closeOnBackdrop = true,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `pl-${useId()}-title`;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx('pl-dialog', size !== 'md' && `pl-dialog--${size}`)}
      data-surface="default"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="pl-dialog__inner">
        <div className="pl-dialog__header">
          <h2 className="pl-dialog__title" id={titleId}>
            {title}
          </h2>
          <Button
            variant="tertiary"
            shape="round"
            size="sm"
            aria-label={closeLabel}
            onClick={() => ref.current?.close()}
            iconStart={
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            }
          />
        </div>
        {children && <div className="pl-dialog__body">{children}</div>}
        {footer && <div className="pl-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}
