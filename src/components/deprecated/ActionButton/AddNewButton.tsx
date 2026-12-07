import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { AddSmall } from "@fdir-react/icons";

import { ActionButton } from "./ActionButton";

export interface AddNewButtonProps {
  /** Aria Props for label */
  ariaLabel?: string;
  /** Aria Props for labelled by */
  ariaLabelledBy?: string;
  /** Disabled state, true or false */
  disabled?: boolean;
  /** Descriptive text for button. */
  label: ReactNode;
  /** Href value if link. */
  href?: string;
  /** Icon colour, from either - turquoise or blue. */
  iconColour?: "turquoise" | "blue";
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
export const AddNewButton = (props: AddNewButtonProps): ReactElement => {
  const {
    href,
    iconColour = "turquoise",
    iconPlacement = "left",
    textColour = "blue",
    isOffset,
    label,
    disabled,
    ariaLabel,
    ariaLabelledBy,
    hasBorder,
    fullWidth,
    onClick,
  } = props;

  return (
    <ActionButton
      ariaLabel={ariaLabel}
      ariaLabelledBy={ariaLabelledBy}
      href={href}
      onClick={onClick}
      icon={<IconWrapper source={AddSmall} />}
      iconPlacement={iconPlacement}
      iconColour={iconColour}
      textColour={textColour}
      isOffset={isOffset}
      disabled={disabled}
      label={label}
      hasBorder={hasBorder}
      fullWidth={fullWidth}
    />
  );
};
