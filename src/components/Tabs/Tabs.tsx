import type { ReactNode } from 'react';
import { Tabs as RadixTabs } from 'radix-ui';
import { cx } from '../../utils/cx';

export interface TabItem {
  /** Unique id for the tab. */
  value: string;
  /** Short tab label. */
  label: ReactNode;
  /** The panel shown when the tab is selected. */
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  /** Describes the set of tabs for screen readers, e.g. "Account settings". */
  label: string;
  /** Selected tab (controlled). */
  value?: string;
  /** Tab selected at first (uncontrolled). Defaults to the first. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** Switches between related panels of content without leaving the page. Built on Radix Tabs. */
export function Tabs({ items, label, value, defaultValue, onValueChange, className }: TabsProps) {
  return (
    <RadixTabs.Root
      className={cx('pl-tabs', className)}
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onValueChange={onValueChange}
    >
      <RadixTabs.List className="pl-tabs__list" aria-label={label}>
        {items.map((item) => (
          <RadixTabs.Trigger key={item.value} value={item.value} className="pl-tabs__tab">
            {item.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((item) => (
        <RadixTabs.Content key={item.value} value={item.value} className="pl-tabs__panel">
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
