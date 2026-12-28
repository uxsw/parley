import { useId, useRef, type FocusEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export interface AiLabelProps {
  /**
   * What AI did, from what, and what to check, in a sentence or two. Makes the label a button that
   * opens it. Without it, the label is only a mark.
   */
  children?: ReactNode;
  /** What screen readers hear for the button. Start with "AI", because that's what people see. */
  label?: string;
  className?: string;
}

/** The letters AI, on something AI made or a place to ask it. Can explain how AI was used. */
export function AiLabel({ children, label = 'AI: how this was made', className }: AiLabelProps) {
  const panelId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  if (!children) return <span className={cx('pl-ai-label', className)}>AI</span>;

  // Tabbing on closes it, so it never covers what the keyboard has moved to. A press outside and
  // Escape are the browser's own.
  const onBlur = ({ relatedTarget }: FocusEvent) => {
    if (!relatedTarget || relatedTarget === button.current) return;
    if (panel.current?.contains(relatedTarget)) return;
    if (panel.current?.matches(':popover-open')) panel.current.hidePopover();
  };

  return (
    <>
      {/* The browser opens it and tells screen readers whether it's open, so this works before any
          JavaScript has loaded. */}
      <button
        ref={button}
        type="button"
        className={cx('pl-ai-label', 'pl-ai-label--button', className)}
        aria-label={label}
        popoverTarget={panelId}
        onBlur={onBlur}
      >
        AI
      </button>
      <div ref={panel} id={panelId} className="pl-ai-label__panel" popover="auto" onBlur={onBlur}>
        {children}
      </div>
    </>
  );
}
