import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Tabs as RadixTabs } from 'radix-ui';
import { cx } from '../../utils/cx';

export interface TabItem {
  /** Unique id for the tab, with no spaces. */
  value: string;
  /** Short tab label. */
  label: ReactNode;
  /** How many things are in the panel, shown after the label. */
  count?: number;
  /** The tab can't be chosen, and the keyboard skips it. Say why nearby. */
  disabled?: boolean;
  /** The panel shown when the tab is selected. */
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  /** Describes the set of tabs for screen readers, e.g. "Account settings". */
  label: string;
  /** Selected tab (controlled). */
  value?: string;
  /** Tab selected at first (uncontrolled). Defaults to the first that isn't disabled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** `manual` waits for Enter or Space before showing a panel. Use it when a panel is slow to load. */
  activationMode?: 'automatic' | 'manual';
  /** Keep hidden panels in the page, so what people typed in them isn't lost. */
  keepMounted?: boolean;
  className?: string;
}

/** Scrolls the list, never the page, until the selected tab is clear of the faded edges. */
function revealSelected(list: HTMLElement, behavior: ScrollBehavior) {
  const tab = list.querySelector('[aria-selected="true"]');
  if (!tab) return;
  const fade = parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0;
  const view = list.getBoundingClientRect();
  const { left, right } = tab.getBoundingClientRect();
  const before = left - (view.left + fade);
  const after = right - (view.right - fade);
  // scrollTo, not scrollBy: the browser may already be scrolling to the tab that took focus.
  if (before < 0) list.scrollTo({ left: list.scrollLeft + before, behavior });
  else if (after > 0) list.scrollTo({ left: list.scrollLeft + after, behavior });
}

/** Switches between related panels of content without leaving the page. Built on Radix Tabs. */
export function Tabs({
  items,
  label,
  value,
  defaultValue,
  onValueChange,
  activationMode,
  keepMounted = false,
  className,
}: TabsProps) {
  const list = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  const [chosen, setChosen] = useState(
    defaultValue ?? items.find((item) => !item.disabled)?.value ?? '',
  );
  const selected = value ?? chosen;

  // The browser only does this for a tab that takes focus, not for a click or a change from code.
  useEffect(() => {
    if (list.current) revealSelected(list.current, shown.current ? 'auto' : 'instant');
    shown.current = true;
  }, [selected]);

  return (
    <RadixTabs.Root
      className={cx('pl-tabs', className)}
      value={selected}
      onValueChange={(next) => {
        setChosen(next);
        onValueChange?.(next);
      }}
      activationMode={activationMode}
    >
      <RadixTabs.List ref={list} className="pl-tabs__list" aria-label={label}>
        {items.map((item) => (
          <RadixTabs.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="pl-tabs__tab"
          >
            {item.label}
            {item.count !== undefined && (
              <>
                {' '}
                <span className="pl-tabs__count">{item.count.toLocaleString('en')}</span>
              </>
            )}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content
          key={item.value}
          value={item.value}
          forceMount={keepMounted || undefined}
          className="pl-tabs__panel"
        >
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
