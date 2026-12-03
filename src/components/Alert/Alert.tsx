import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';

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

const paths: Record<Variant, ReactNode> = {
  info: <path d="M12 16v-5M12 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  success: <path d="m8 12 3 3 5-6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  warning: (
    <path d="M12 9v4M12 17h.01M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
  ),
  danger: <path d="m15 9-6 6M9 9l6 6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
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
      <span className="pl-alert__icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {paths[variant]}
        </svg>
      </span>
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
