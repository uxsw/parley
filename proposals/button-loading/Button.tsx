// PROPOSAL: Button with a loading state. A copy of src/components/Button/Button.tsx with the
// proposed changes marked "Proposed". Not exported from Pilotlight. See proposal.md.
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { cx } from '../../src/utils/cx';

interface ButtonOwnProps {
  /** Visual emphasis. Use one primary per view. */
  variant?: 'primary' | 'secondary' | 'tertiary';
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
     * Proposed. The action is in progress: shows a spinner in place of iconStart, and the
     * button stays focusable but ignores presses until loading ends.
     */
    loading?: boolean;
  };

type AsLink = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps> & {
    /** Renders a link (an `a` element) styled as a button. Use for navigation, not actions. */
    href: string;
    loading?: undefined;
  };

export type ButtonProps = AsButton | AsLink;

// Proposed: a three-quarter ring, coloured by the button's text colour.
const Spinner = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" strokeDasharray="42 57" />
  </svg>
);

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
    loading = false,
    className,
    children,
    ...rest
  } = props;

  const iconOnly = !children && Boolean(iconStart || iconEnd);

  if (import.meta.env.DEV && iconOnly && !rest['aria-label'] && !rest['aria-labelledby']) {
    console.warn('Pilotlight Button: icon-only buttons need an aria-label.');
  }

  const classes = cx(
    'pl-button',
    variant !== 'primary' && `pl-button--${variant}`,
    size !== 'md' && `pl-button--${size}`,
    shape === 'round' && 'pl-button--round',
    iconOnly && 'pl-button--icon-only',
    fullWidth && 'pl-button--full-width',
    loading && 'pl-button--loading', // Proposed
    className,
  );

  const content = (
    <>
      {loading ? (
        // Proposed: the spinner takes the start icon's place, so the label doesn't move.
        <span className="pl-button__spinner" aria-hidden="true">
          <Spinner />
        </span>
      ) : (
        iconStart && (
          <span className="pl-button__icon" aria-hidden="true">
            {iconStart}
          </span>
        )
      )}
      {children}
      {iconEnd && (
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

  // Proposed: while loading, presses do nothing (not even submitting a form), but the button
  // keeps focus, so keyboard and screen reader users don't lose their place.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      className={classes}
      {...buttonRest}
      aria-disabled={loading || buttonRest['aria-disabled'] || undefined}
      onClick={handleClick}
    >
      {content}
    </button>
  );
}
