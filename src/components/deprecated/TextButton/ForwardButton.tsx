import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ArrowRight } from "@fdir-react/icons";

import { TextButton } from "./TextButton";

export interface ForwardButtonProps {
  ariaLabel?: string;
  ariaLabelledBy?: string;
  disabled?: boolean;
  label: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  underlined?: boolean;
  href?: string;
  newTab?: boolean;
}

/** @deprecated Use Button instead */
export const ForwardButton = (props: ForwardButtonProps): ReactElement => {
  const {
    ariaLabel,
    ariaLabelledBy,
    disabled,
    label,
    onClick = () => null,
    underlined,
    href,
    newTab,
  } = props;

  return (
    <TextButton
      animatingElement="icon"
      ariaLabel={ariaLabel}
      ariaLabelledBy={ariaLabelledBy}
      icon={<IconWrapper source={ArrowRight} />}
      iconPlacement="right"
      noMargin
      isIconExtraPadded
      isUnderlined={underlined}
      isDisabled={disabled}
      label={label}
      onClick={onClick}
      href={href}
      newTab={newTab}
    />
  );
};
