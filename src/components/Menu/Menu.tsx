import {
  Fragment,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { DropdownMenu } from 'radix-ui';
import { cx } from '../../utils/cx';
import { overlayContainer } from '../../utils/overlay';

export interface MenuItem {
  /** What it does, starting with a verb: "Rename", "Delete project". */
  label: string;
  /** Drawn before the label. Decorative. Give every item one, or none. */
  icon?: ReactNode;
  /** Called when the item is chosen, once the menu has closed. */
  onSelect?: () => void;
  /** Makes the item a link. Use for going to a page, not for actions. */
  href?: string;
  /** danger: destroys something. Put it in a group of its own, at the end. */
  variant?: 'default' | 'danger';
  /** Shown but can't be chosen. Leaving the item out is usually better. */
  disabled?: boolean;
}

/** Items kept together, with a line between them and the next group. */
export interface MenuItemGroup {
  items: MenuItem[];
}

export interface MenuProps {
  /** The Button that opens the menu. Its label names the menu too. */
  trigger: ReactElement;
  /** Items, or groups of items. */
  items: (MenuItem | MenuItemGroup)[];
  /** Height of the items. On a touchscreen they are always 44px. */
  size?: 'sm' | 'md';
  /** Which edge of the button the menu lines up with. Use end for a button at the end of a row. */
  align?: 'start' | 'end';
}

const isGroup = (i: MenuItem | MenuItemGroup): i is MenuItemGroup => 'items' in i;

/** Loose items next to each other make a group of their own. */
function toGroups(items: MenuProps['items']) {
  const groups: MenuItem[][] = [];
  let loose: MenuItem[] | undefined;
  for (const item of items) {
    if (isGroup(item)) {
      groups.push(item.items);
      loose = undefined;
    } else if (loose) loose.push(item);
    else groups.push((loose = [item]));
  }
  return groups.filter((g) => g.length);
}

/**
 * A short list of actions that opens from a button. Built on Radix Dropdown Menu, which follows
 * the WAI-ARIA menu button pattern. React only: a menu's keyboard behaviour needs JavaScript.
 */
export function Menu({ trigger, items, size = 'md', align = 'start' }: MenuProps) {
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pressedWithMouse = useRef(false);
  // Whether the last thing used was a mouse or finger, not a key. Focus follows the mouse through a
  // menu, and browsers would show the keyboard's focus ring on every item it passes.
  const [pointing, setPointing] = useState(false);
  // True when close() has already put focus where it belongs, so it isn't moved again.
  const focusMoved = useRef(false);
  // The menu opens in a portal at the end of the page, or of the dialog it's in, so carry the
  // button's theme, surface and direction over to it.
  const [context, setContext] = useState<{
    theme?: string;
    surface: string;
    dir?: 'ltr' | 'rtl';
    container?: HTMLElement;
  }>({ surface: 'default' });

  const onOpenChange = (next: boolean) => {
    const element = button.current;
    if (next && element) {
      focusMoved.current = false;
      setContext({
        theme: element.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined,
        surface: element.closest('[data-surface]')?.getAttribute('data-surface') ?? 'default',
        dir: getComputedStyle(element).direction as 'ltr' | 'rtl',
        container: overlayContainer(element),
      });
    }
    setOpen(next);
  };

  const focusButton = () => button.current?.focus({ focusVisible: !pointing } as FocusOptions);

  // Closes at once and puts focus back on the button, before anything else happens. A dialog
  // opened by an item then remembers the button, and returns focus to it.
  const close = () => {
    focusMoved.current = true;
    flushSync(() => setOpen(false));
    focusButton();
  };

  // Radix ignores Tab. Here it closes the menu and carries on from the button, as people expect:
  // the browser moves focus itself, so this only has to stop Radix preventing it.
  const onKeyDownCapture = (event: KeyboardEvent) => {
    setPointing(false);
    if (event.key !== 'Tab') return;
    event.stopPropagation();
    close();
  };

  const isBusy = () => button.current?.getAttribute('aria-disabled') === 'true';

  return (
    <DropdownMenu.Root open={open} onOpenChange={onOpenChange} dir={context.dir}>
      <DropdownMenu.Trigger
        asChild
        ref={button}
        // Radix opens on press. On a touchscreen that would open the menu when someone starts to
        // scroll, so there it waits for the tap.
        onPointerDown={(event) => {
          setPointing(true);
          pressedWithMouse.current = event.pointerType === 'mouse';
          if (!pressedWithMouse.current || isBusy()) event.preventDefault();
        }}
        onClick={() => {
          if (!pressedWithMouse.current && !isBusy()) onOpenChange(!open);
          pressedWithMouse.current = false;
        }}
        onKeyDown={(event) => {
          setPointing(false);
          if (isBusy() && event.key !== 'Tab') event.preventDefault();
        }}
      >
        {trigger}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal container={context.container}>
        <DropdownMenu.Content
          className={cx('pl-menu', size !== 'md' && `pl-menu--${size}`)}
          align={align}
          sideOffset={4}
          collisionPadding={8}
          loop
          data-theme={context.theme}
          data-surface={context.surface}
          data-pointing={pointing || undefined}
          onKeyDownCapture={onKeyDownCapture}
          onPointerDownCapture={() => setPointing(true)}
          onPointerMove={(event) => {
            // Browsers also send this, with no movement, when the menu opens under a still mouse.
            if (event.movementX || event.movementY) setPointing(true);
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (!focusMoved.current) focusButton();
          }}
        >
          {toGroups(items).map((group, g) => (
            <Fragment key={g}>
              {g > 0 && <DropdownMenu.Separator className="pl-menu__divider" />}
              {group.map((item) => (
                <Item key={item.label} item={item} close={close} />
              ))}
            </Fragment>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function Item({ item, close }: { item: MenuItem; close: () => void }) {
  const { label, icon, onSelect, href, variant = 'default', disabled } = item;
  const isLink = href !== undefined && !disabled;
  const content = (
    <>
      {icon && (
        <span className="pl-menu__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="pl-menu__label">{label}</span>
    </>
  );
  return (
    <DropdownMenu.Item
      asChild={isLink}
      className={cx('pl-menu__item', variant === 'danger' && 'pl-menu__item--danger')}
      disabled={disabled}
      textValue={label}
      onSelect={() => {
        // A link has to stay on the page until the browser has followed it. Radix closes the menu.
        if (!isLink) close();
        onSelect?.();
      }}
    >
      {isLink ? <a href={href}>{content}</a> : content}
    </DropdownMenu.Item>
  );
}
