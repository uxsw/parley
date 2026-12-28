import { useRef, useState, type ReactNode } from 'react';
import { Popover } from 'radix-ui';
import { cx } from '../../src/utils/cx';

/** The letters AI, for showing beside something. Hidden from screen readers: say it in words too. */
export function AiMark() {
  return (
    <span className="pl-ai-label" aria-hidden="true">
      AI
    </span>
  );
}

export interface AiLabelProps {
  /** What AI did here, from what, and what to check. A sentence or two. */
  children: ReactNode;
  /** What screen readers hear. Starts with "AI", because that is what people can see. */
  label?: string;
  className?: string;
}

/** Marks something AI made. Pressing it explains how it was made. */
export function AiLabel({ children, label = 'AI: about this answer', className }: AiLabelProps) {
  const button = useRef<HTMLButtonElement>(null);
  const [context, setContext] = useState<{ surface?: string; container?: HTMLElement }>({});

  // The panel opens outside the answer, so carry its surface over.
  const onOpenChange = (open: boolean) => {
    const element = button.current;
    if (!open || !element) return;
    setContext({
      surface: element.closest('[data-surface]')?.getAttribute('data-surface') ?? undefined,
      // Only so the proposal's scoped CSS reaches it. Promoted, this would be overlayContainer().
      container: element.closest<HTMLElement>('[data-proposal]') ?? undefined,
    });
  };

  return (
    <Popover.Root onOpenChange={onOpenChange}>
      <Popover.Trigger
        ref={button}
        className={cx('pl-ai-label pl-ai-label--button', className)}
        aria-label={label}
      >
        AI
      </Popover.Trigger>
      <Popover.Portal container={context.container}>
        <Popover.Content
          className="pl-ai-label__panel"
          data-surface={context.surface}
          aria-label={label}
          align="end"
          sideOffset={4}
          collisionPadding={16}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
