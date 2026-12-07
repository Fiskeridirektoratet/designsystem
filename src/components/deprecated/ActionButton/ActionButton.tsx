import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import clsx from "clsx";

import { TextButton } from "../TextButton";

export interface ActionButtonProps {
  /** Aria Props for label */
  ariaLabel?: string;
  /** Aria Props for labelled by */
  ariaLabelledBy?: string;
  /** Class name. */
  customClassName?: string;
  /** Disabled state, true or false */
  disabled?: boolean;
  /** Descriptive text for button. */
  label: ReactNode | string;
  /** Href value if link. */
  href?: string;
  /** Icon render, accepts either a node or a material-ui icon string. */
  icon: ReactNode | string;
  /** Icon colour, from either - turquoise or blue. */
  iconColour?: "turquoise" | "blue" | "red";
  /** Icon placement, from either - left or right. */
  iconPlacement?: "left" | "right";
  /** Text colour, from either - turquoise or blue. */
  textColour?: "turquoise" | "blue";
  /** Determines if icon is offset or not */
  isOffset?: boolean;
  /** Adds border to button */
  hasBorder?: boolean;
  /** Makes the button full width */
  fullWidth?: boolean;
  /** Called when button is clicked. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

/**
 * @deprecated
 * Will be replaced by upcoming `SecondaryButton` component.
 */
export const ActionButton = (props: ActionButtonProps): ReactElement => {
  const {
    href,
    icon,
    iconColour,
    iconPlacement,
    textColour,
    isOffset,
    label,
    disabled,
    customClassName,
    ariaLabel,
    ariaLabelledBy,
    hasBorder,
    fullWidth,
    onClick,
  } = props;

  const renderIcon = () => <span className="fdir-action-button__icon icon">{icon}</span>;

  return (
    <TextButton
      ariaLabel={ariaLabel}
      ariaLabelledBy={ariaLabelledBy}
      className={clsx(
        "fdir-action-button",
        `fdir-action-button__icon-${iconColour}`,
        `fdir-action-button__text-${textColour}`,
        { "fdir-action-button--offset": isOffset },
        { "fdir-action-button--border": hasBorder },
        customClassName,
      )}
      href={href}
      onClick={onClick}
      icon={renderIcon()}
      iconPlacement={iconPlacement}
      isDisabled={disabled}
      fullWidth={fullWidth}
      label={label}
    />
  );
};

ActionButton.defaultProps = {
  iconColour: "turquoise",
  iconPlacement: "left",
  textColour: "blue",
};
