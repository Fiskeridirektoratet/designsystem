import type { MouseEventHandler, ReactElement } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronRightSmall } from "@fdir-react/icons";

import { TextButton } from "./TextButton";

interface NextButtonProps {
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

/** @deprecated Use Button instead */
export const NextButton = (props: NextButtonProps): ReactElement => {
  const { onClick = () => null, disabled, ariaLabel = "Neste" } = props;

  return (
    <TextButton
      ariaLabel={ariaLabel}
      isDisabled={disabled}
      onClick={onClick}
      icon={<IconWrapper source={ChevronRightSmall} />}
      iconPlacement="left"
      noMargin
    />
  );
};
