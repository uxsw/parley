import {
  useId,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { markAutofocus } from '../../utils/autofocus';
import { cx } from '../../utils/cx';

interface ButtonOwnProps {
  /**
   * Visual emphasis. Use one primary per view.
   * danger: the button that confirms a destructive action, in place of the primary.
   */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** default: small radius. round: a pill, or a circle when icon-only. */
  shape?: 'default' | 'round';
  /** Icon before the label. Decorative: hidden from assistive tech. */
  iconStart?: ReactNode;
  /** Icon after the label. Decorative: hidden from assistive tech. */
  iconEnd?: ReactNode;
  /** Stretch to fill the container. */
  fullWidth?: boolean;
  children?: ReactNode;
}

type AsButton = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & {
    href?: undefined;
    /**
     * The action is in progress. Shows a spinner in place of iconStart and ignores presses, but
     * keeps focus. Pass false when idle, not undefined, so screen readers hear it start.
     */
    loading?: boolean;
    /** What screen readers hear when loading starts. */
    loadingLabel?: string;
  };

type AsLink = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps> & {
    /** Renders a link (an `a` element) styled as a button. Use for navigation, not actions. */
    href: string;
    loading?: undefined;
    loadingLabel?: undefined;
  };

export type ButtonProps = AsButton | AsLink;

/**
 * Triggers an action, or navigates when given an href.
 * Icon-only buttons (an icon and no children) must have an aria-label.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    shape = 'default',
    iconStart,
    iconEnd,
    fullWidth = false,
    loading,
    loadingLabel = 'Loading',
    className,
    children,
    ...rest
  } = props;

  const statusId = useId();
  const iconOnly = !children && Boolean(iconStart || iconEnd);

  if (import.meta.env.DEV && iconOnly && !rest['aria-label'] && !rest['aria-labelledby']) {
    console.warn('Parley Button: icon-only buttons need an aria-label.');
  }

  const classes = cx(
    'pl-button',
    variant !== 'primary' && `pl-button--${variant}`,
    size !== 'md' && `pl-button--${size}`,
    shape === 'round' && 'pl-button--round',
    iconOnly && 'pl-button--icon-only',
    fullWidth && 'pl-button--full-width',
    loading && 'pl-button--loading',
    className,
  );

  const content = (
    <>
      {loading ? (
        <span className="pl-button__spinner" aria-hidden="true" />
      ) : (
        iconStart && (
          <span className="pl-button__icon" aria-hidden="true">
            {iconStart}
          </span>
        )
      )}
      {children}
      {iconEnd && !(loading && iconOnly) && (
        <span className="pl-button__icon" aria-hidden="true">
          {iconEnd}
        </span>
      )}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  const {
    type = 'button',
    onClick,
    ...buttonRest
  } = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  // aria-disabled keeps focus on the button, where disabled would drop it. Stopping the click also
  // stops it submitting its form, including when someone presses Enter in a field.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) event.preventDefault();
    else onClick?.(event);
  };

  const button = (
    <button
      ref={buttonRest.autoFocus ? markAutofocus : undefined}
      type={type}
      className={classes}
      {...buttonRest}
      aria-disabled={loading || buttonRest['aria-disabled']}
      aria-describedby={cx(buttonRest['aria-describedby'], loading && statusId) || undefined}
      onClick={handleClick}
    >
      {content}
    </button>
  );
  if (loading === undefined) return button;

  // Beside the button, not in it: screen readers don't announce changes inside a button. It is
  // there before loading starts, because a live region that arrives with its text is often missed.
  return (
    <>
      {button}
      <span id={statusId} role="status" className="pl-visually-hidden">
        {loading && loadingLabel}
      </span>
    </>
  );
}
