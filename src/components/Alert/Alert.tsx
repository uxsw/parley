import { useImperativeHandle, useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon/Icon';

type Variant = 'info' | 'success' | 'warning' | 'danger';

interface AlertOwnProps {
  variant?: Variant;
  /** Short summary in bold. Optional. */
  title?: ReactNode;
  /** Renders the title as a heading at this level, e.g. for an error summary at the top of a page. */
  headingLevel?: 2 | 3 | 4;
  /**
   * For alerts that appear after the page loads. polite: announced when the user is idle
   * (role=status). assertive: interrupts (role=alert), for errors only. Leave off for alerts
   * present on page load.
   */
  live?: 'polite' | 'assertive';
  /** The one thing to do about it: a small secondary Button, or a Link. Never two. */
  action?: ReactNode;
  /**
   * Adds a dismiss button. Called once the alert has faded out: remove it, remember that this
   * condition was dismissed, and move focus to what comes next. Leave off while something is broken.
   */
  onDismiss?: () => void;
  /** Label for the dismiss button, for screen readers. */
  dismissLabel?: string;
  /** The alert itself, e.g. to move focus to an error summary. Needs tabIndex={-1} to take focus. */
  ref?: Ref<HTMLDivElement>;
  children?: ReactNode;
}

export type AlertProps = AlertOwnProps & Omit<HTMLAttributes<HTMLDivElement>, keyof AlertOwnProps>;

const prefix: Record<Variant, string> = {
  info: 'Information',
  success: 'Success',
  warning: 'Warning',
  danger: 'Error',
};

const icons: Record<Variant, IconName> = {
  info: 'status-info',
  success: 'status-success',
  warning: 'status-warning',
  danger: 'status-danger',
};

/** A status message: information, success, warning or an error. */
export function Alert({
  variant = 'info',
  title,
  headingLevel,
  live,
  action,
  onDismiss,
  dismissLabel = 'Dismiss',
  ref,
  className,
  children,
  ...rest
}: AlertProps) {
  const Title = headingLevel ? (`h${headingLevel}` as const) : 'p';
  const role = live === 'assertive' ? 'alert' : live === 'polite' ? 'status' : undefined;
  const alertElement = useRef<HTMLDivElement>(null);

  // Alert needs the element too, to fade it out, so both share it.
  useImperativeHandle(ref, () => alertElement.current!);

  const dismiss = async () => {
    const alert = alertElement.current;
    if (!alert || alert.hasAttribute('data-closing')) return;
    alert.setAttribute('data-closing', '');
    await Promise.allSettled(alert.getAnimations().map((a) => a.finished));
    onDismiss?.();
    // Comes back if the parent decided to keep it.
    alert.removeAttribute('data-closing');
  };

  return (
    <div
      ref={alertElement}
      className={cx('pl-alert', variant !== 'info' && `pl-alert--${variant}`, className)}
      role={role}
      // The tint is light on every surface, so what's inside always uses the light surface's colours.
      data-surface="default"
      {...rest}
    >
      <Icon name={icons[variant]} className="pl-alert__icon" />
      <div className="pl-alert__body">
        <div className="pl-alert__content">
          {title && (
            <Title className="pl-alert__title">
              <span className="pl-visually-hidden">{prefix[variant]}: </span>
              {title}
            </Title>
          )}
          {children && (
            <div>
              {!title && <span className="pl-visually-hidden">{prefix[variant]}: </span>}
              {children}
            </div>
          )}
        </div>
        {action && <div className="pl-alert__action">{action}</div>}
      </div>
      {onDismiss && (
        <div className="pl-alert__end">
          <button
            type="button"
            className="pl-alert__dismiss"
            aria-label={dismissLabel}
            onClick={dismiss}
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  );
}
