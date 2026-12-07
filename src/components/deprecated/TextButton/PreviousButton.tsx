import type { MouseEventHandler, ReactElement } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronLeftSmall } from "@fdir-react/icons";

import { TextButton } from "./TextButton";

export interface PreviousButtonProps {
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

/** @deprecated Use Button instead.  */
export const PreviousButton = (props: PreviousButtonProps): ReactElement => {
  const { onClick = () => null, disabled, ariaLabel = "Forrige" } = props;

  return (
    <TextButton
      ariaLabel={ariaLabel}
      isDisabled={disabled}
      onClick={onClick}
      icon={<IconWrapper source={ChevronLeftSmall} />}
      iconPlacement="left"
      noMargin
    />
  );
};
