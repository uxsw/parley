// PROPOSAL: Button with a danger variant. A copy of src/components/Button/Button.tsx with the
// proposed changes marked "Proposed". Not exported from Pilotlight. See proposal.md.
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../src/utils/cx';

interface ButtonOwnProps {
  /**
   * Visual emphasis. Use one primary per view.
   * Proposed: danger, for the button that confirms a destructive action.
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
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & { href?: undefined };

type AsLink = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps> & {
    /** Renders a link (an `a` element) styled as a button. Use for navigation, not actions. */
    href: string;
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
    className,
  );

  const content = (
    <>
      {iconStart && (
        <span className="pl-button__icon" aria-hidden="true">
          {iconStart}
        </span>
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

  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
