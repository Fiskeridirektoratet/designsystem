import React from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { CancelSmall } from "@fdir-react/components/assets/icons/base";
import clsx from "clsx";

interface CloseIconButtonProps {
  onClick: (() => void) | ((e: React.MouseEvent<HTMLButtonElement>) => void);
  className?: string;
  small?: boolean;
}

export function CloseIconButton({ onClick, small, className }: CloseIconButtonProps) {
  return (
    <button
      aria-label="lukk-knapp"
      className={clsx(
        className,
        `fdir-close-icon-button fdir-close-icon-button--${small ? "small" : "large"}`,
      )}
      onClick={onClick}
    >
      <IconWrapper source={CancelSmall} />
    </button>
  );
}
