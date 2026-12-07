import type { HTMLAttributes, ReactNode } from 'react';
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
  className,
  children,
  ...rest
}: AlertProps) {
  const Title = headingLevel ? (`h${headingLevel}` as const) : 'p';
  const role = live === 'assertive' ? 'alert' : live === 'polite' ? 'status' : undefined;
  return (
    <div
      className={cx('pl-alert', variant !== 'info' && `pl-alert--${variant}`, className)}
      role={role}
      {...rest}
    >
      <Icon name={icons[variant]} className="pl-alert__icon" />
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
    </div>
  );
}
