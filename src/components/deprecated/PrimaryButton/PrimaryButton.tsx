import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { WaveLoader } from "@fdir-react/components/feedback";
import { ExternalLink } from "@fdir-react/icons";
import clsx from "clsx";

export interface PrimaryButtonProps {
  /** Class name. */
  className?: string;
  /** Disabled state, true or false */
  disabled?: boolean;
  /** Href value if link. */
  href?: string;
  /** Button id. */
  id?: string;
  /** Descriptive text for button. */
  label: ReactNode;
  /** Called when button is clicked. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Type choice between:
   * button - requires onClick event
   * submit - Submit form
   * reset - Reset form
   */
  type?: "button" | "submit" | "reset";
  /** Button Variant choice */
  variant?: "primary" | "secondary" | "complementary" | "danger";
  /** Determines if external icon should be shown or not */
  external?: boolean;
  /** Aria Props for label */
  ariaProps?: { "aria-label": string };
  /** isLoading will show loader on button instead of label */
  isLoading?: boolean;
}

/**
 * @deprecated
 * Will be replaced by upcoming `CallToActionButtonV1` component.
 * @see https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=18887-13661&mode=dev
 */
export const PrimaryButton = ({
  className,
  disabled,
  href,
  id,
  label,
  onClick,
  type = "button",
  variant = "primary",
  external = false,
  ariaProps,
  isLoading,
}: PrimaryButtonProps): ReactElement => {
  const classes = clsx(
    "fdir-button",
    `fdir-button--${variant}`,
    { "fdir-button--disabled": disabled || isLoading },
    className,
  );

  const externalIcon = external ? (
    <IconWrapper source={ExternalLink} className="fdir-button__icon" />
  ) : null;

  const content = (
    <>
      <span className="fdir-button__label">{label}</span>
      {externalIcon}
    </>
  );

  return href ? (
    <a id={id} className={classes} href={!disabled && !isLoading ? href : undefined} {...ariaProps}>
      {isLoading ? <WaveLoader /> : content}
    </a>
  ) : (
    <button
      id={id}
      className={classes}
      disabled={disabled || isLoading}
      onClick={onClick}
      type={type}
      {...ariaProps}
    >
      {isLoading ? <WaveLoader /> : content}
    </button>
  );
};
