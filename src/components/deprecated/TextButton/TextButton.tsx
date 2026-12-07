import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { isUrlExternal } from "@fdir-react/helpers";
import clsx from "clsx";

export interface TextButtonProps {
  /** Aria Props for label */
  ariaLabel?: string;
  /** Aria Props for labelled by */
  ariaLabelledBy?: string;
  /** Aria Props for has pop up */
  ariaHasPopup?: boolean;
  /** Aria Props for expanded */
  ariaExpanded?: boolean;
  /** Determines which element should be animated */
  animatingElement?: "icon" | "label";
  /** Class name. */
  className?: string;
  /** Turquoise color (default: dark blue) */
  turquoise?: boolean;
  /** Href value if link. */
  href?: string;
  /** Icon render, accepts a node. */
  icon?: ReactNode;
  /** Should add a white box around the icon if present */
  iconBox?: boolean;
  /** Icon placement, from either - left or right. */
  iconPlacement?: "left" | "right";
  /** Determines if icon will be extra padded */
  isIconExtraPadded?: boolean;
  /** Determines if button is underlined */
  isUnderlined?: boolean;
  /** Disabled state, true or false */
  isDisabled?: boolean;
  /** Descriptive text for button. */
  label?: ReactNode | string;
  /** Determines if button has margin */
  noMargin?: boolean;
  /** Makes the button full width */
  fullWidth?: boolean;
  /** Called when button is clicked. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Called when button is hovered. */
  onMouseEnter?: MouseEventHandler<HTMLButtonElement>;
  /** Button title on hover */
  title?: string;
  /** Type choice between:
   * button - requires onClick event
   * submit - Submit form
   * reset - Reset form
   */
  type?: "button" | "reset" | "submit";
  /** Determines if external link should be opened in new tab */
  newTab?: boolean;
}

/**
 * @deprecated use Button instead.
 */
export const TextButton = (props: TextButtonProps): ReactElement => {
  const {
    animatingElement,
    ariaLabel,
    ariaLabelledBy,
    ariaExpanded,
    ariaHasPopup,
    className,
    turquoise,
    href,
    icon,
    iconBox,
    iconPlacement = "right",
    isIconExtraPadded,
    isUnderlined,
    isDisabled,
    noMargin,
    fullWidth,
    onClick,
    onMouseEnter,
    title,
    type = "button",
    newTab,
  } = props;
  const label = props.label ?? null;
  const isExternal = isUrlExternal(href);

  const renderLabel = () => label && <span className="fdir-text-button__label">{label}</span>;

  const renderIcon = () =>
    icon && (
      <span
        className={clsx("fdir-text-button__icon", {
          "fdir-text-button__icon--turquoise": turquoise,
        })}
      >
        {icon}
      </span>
    );

  const renderContent = () => (
    <span className="fdir-text-button__content">
      {renderIcon()}
      {renderLabel()}
    </span>
  );

  const classes = clsx(
    "fdir-text-button",
    {
      "fdir-text-button--has-icon": icon,
      "fdir-text-button--iconBox": !!icon && iconBox,
      "fdir-text-button--has-label": label,
      [`fdir-text-button--icon-${iconPlacement}`]: icon,
      [`fdir-text-button--${animatingElement}-is-animating`]: animatingElement,
      "fdir-text-button--icon-is-extra-padded": isIconExtraPadded,
      "fdir-text-button--underline": isUnderlined,
      "fdir-text-button--no-margin": noMargin,
      "fdir-text-button--full-width": fullWidth,
      "fdir-text-button--turquoise": turquoise,
    },
    className,
  );

  if (!(icon || label)) {
    return (
      <span className="fdir-text-button_missing-content">TextButton krever icon eller label</span>
    );
  }

  if (isExternal) {
    const propSet = {
      target: "_blank",
      rel: "noopener noreferrer",
    };
    return (
      <a
        className={classes}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-expanded={ariaExpanded}
        href={href}
        title={title}
        {...(newTab ? propSet : {})}
      >
        {renderContent()}
      </a>
    );
  }

  return (
    <button
      className={classes}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-haspopup={ariaHasPopup}
      aria-expanded={ariaExpanded}
      type={type}
      disabled={isDisabled}
    >
      {renderContent()}
    </button>
  );
};
