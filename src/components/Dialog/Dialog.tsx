import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';

export interface DialogProps {
  /** Whether the dialog is open. */
  open: boolean;
  /**
   * Called when someone asks to close it: close button, Escape key or a click on the backdrop.
   * The dialog closes once `open` is false.
   */
  onClose: () => void;
  /** Dialog heading. Also its accessible name. */
  title: ReactNode;
  children?: ReactNode;
  /** Buttons at the bottom, at the end of the row: the way out first, then the main action. */
  footer?: ReactNode;
  /** Width. md (32rem) by default. lg fills the screen on phones. */
  size?: 'sm' | 'md' | 'lg';
  /**
   * alertdialog: for a decision that is hard to undo, such as deleting. The message is read out as
   * it opens, and clicking the backdrop doesn't close it.
   */
  role?: 'dialog' | 'alertdialog';
  /** True while something is being saved. Nothing closes the dialog until it's done. */
  busy?: boolean;
  /** Label for the close button, for screen readers. */
  closeLabel?: string;
  /**
   * Close when the backdrop is clicked. Turn off for dialogs where input could be lost.
   * Defaults to true, or false for an alertdialog.
   */
  closeOnBackdrop?: boolean;
  ref?: Ref<HTMLDialogElement>;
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
  role = 'dialog',
  busy = false,
  closeLabel = 'Close',
  closeOnBackdrop = role !== 'alertdialog',
  ref,
}: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const pressedBackdrop = useRef(false);
  const [scrolls, setScrolls] = useState(false);
  // Goes up when the browser closes the dialog itself, so it is matched to `open` again.
  const [closes, setCloses] = useState(0);
  const id = `pl-${useId()}`;
  const isAlert = role === 'alertdialog';
  const hasBody = Boolean(children);

  useImperativeHandle(ref, () => dialog.current!);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open, closes]);

  // A body too long for the screen scrolls, so it has to be reachable with a keyboard.
  useEffect(() => {
    const element = body.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setScrolls(element.scrollHeight > element.clientHeight),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasBody]);

  const requestClose = () => {
    if (!busy) onClose();
  };

  return (
    <dialog
      ref={dialog}
      className={cx('pl-dialog', size !== 'md' && `pl-dialog--${size}`)}
      data-surface="default"
      role={isAlert ? role : undefined}
      aria-labelledby={`${id}-title`}
      aria-describedby={isAlert && hasBody ? `${id}-body` : undefined}
      // Escape. Ask first, so the dialog never closes while the page still says it's open.
      onCancel={(e) => {
        // A file input's cancel event bubbles up to here.
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        requestClose();
      }}
      // Closed by the browser: a form with method="dialog", or a second Escape, which can't be
      // prevented. When `open` is already false, the page closed it and doesn't need telling.
      onClose={(e) => {
        if (e.target !== e.currentTarget || !open) return;
        requestClose();
        setCloses((n) => n + 1);
      }}
      // The press has to start on the backdrop too, so dragging to select text and letting go
      // outside doesn't close it.
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (closeOnBackdrop && pressedBackdrop.current && e.target === e.currentTarget) {
          requestClose();
        }
      }}
    >
      <div className="pl-dialog__inner">
        <div className="pl-dialog__header">
          <h2 className="pl-dialog__title" id={`${id}-title`}>
            {title}
          </h2>
          <Button
            className="pl-dialog__close"
            variant="tertiary"
            shape="round"
            size="sm"
            aria-label={closeLabel}
            aria-disabled={busy || undefined}
            onClick={requestClose}
            iconStart={<Icon name="close" />}
          />
        </div>
        {hasBody && (
          <div
            ref={body}
            className={cx('pl-dialog__body', scrolls && 'pl-dialog__body--scrolls')}
            id={`${id}-body`}
            role={scrolls ? 'group' : undefined}
            aria-labelledby={scrolls ? `${id}-title` : undefined}
            tabIndex={scrolls ? 0 : undefined}
          >
            {children}
          </div>
        )}
        {footer && <div className="pl-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}
