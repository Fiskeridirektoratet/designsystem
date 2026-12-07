import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { Delete, CancelSmall } from "@fdir-react/icons";

import { ActionButton } from "./ActionButton";

interface DeleteButtonProps {
  /** Aria Props for label */
  ariaLabel?: string;
  /** Aria Props for labelled by */
  ariaLabelledBy?: string;
  /** Disabled state, true or false */
  disabled?: boolean;
  /** Descriptive text for button. */
  label?: ReactNode;
  /** Icon name */
  iconName?: "delete" | "trashcan";
  /** Should icon be red? Default false */
  redIcon?: boolean;
  /** Icon placement, from either - left or right. */
  iconPlacement?: "left" | "right";
  /** Determines if icon is offset or not */
  isOffset?: boolean;
  /** Adds border to button */
  hasBorder?: boolean;
  /** Called when button is clicked. */
  onClick: MouseEventHandler<HTMLButtonElement>;
}

/**
 * @deprecated
 * Will be replaced by upcoming `SecondaryButton` component.
 */
export const DeleteButton = (props: DeleteButtonProps): ReactElement => {
  const {
    iconName = "delete",
    iconPlacement = "left",
    isOffset,
    label = "Slett",
    disabled,
    ariaLabel,
    ariaLabelledBy,
    hasBorder,
    onClick,
    redIcon,
  } = props;

  const icon =
    iconName === "trashcan" ? (
      <IconWrapper source={Delete} />
    ) : (
      <IconWrapper source={CancelSmall} ariaHidden={false} />
    );

  return (
    <ActionButton
      ariaLabel={ariaLabel}
      ariaLabelledBy={ariaLabelledBy}
      customClassName="fdir-action-button__delete"
      onClick={onClick}
      icon={icon}
      iconColour={redIcon ? "red" : "blue"}
      iconPlacement={iconPlacement}
      isOffset={isOffset}
      disabled={disabled}
      label={label}
      hasBorder={hasBorder}
    />
  );
};
