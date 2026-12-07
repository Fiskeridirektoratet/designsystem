import type { MouseEventHandler, ReactElement, ReactNode } from "react";
import { useEffect, useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ArrowLeft } from "@fdir-react/icons";
import clsx from "clsx";

import { TextButton } from "./TextButton";

export interface BackButtonProps {
  ariaLabel?: string;
  ariaLabelledBy?: string;
  disabled?: boolean;
  label: ReactNode;
  href?: string;
  isOffset?: boolean;
  onClick?: MouseEventHandler;
  /** Turquoise color (default: dark blue) */
  turquoise?: boolean;
}

/** @deprecated Use Button instead */
export const BackButton = ({
  href,
  isOffset,
  label,
  disabled,
  ariaLabel,
  ariaLabelledBy,
  onClick,
  turquoise,
}: BackButtonProps): ReactElement | null => {
  const [hrefToUse, setHrefToUse] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (href) {
      setHrefToUse(href);
    } else {
      // If href prop is undefined, we remove the last "/..." in the URL
      const autoHref = window.location.href.split("/");
      if (!autoHref[autoHref.length - 1]) {
        autoHref.pop();
      }
      autoHref.pop();
      setHrefToUse(autoHref.join("/"));
    }
  }, [href]);

  return (
    <TextButton
      animatingElement="icon"
      ariaLabel={ariaLabel}
      ariaLabelledBy={ariaLabelledBy}
      className={clsx("fdir-back-button", {
        "fdir-back-button--offset": isOffset,
      })}
      href={hrefToUse}
      icon={<IconWrapper source={ArrowLeft} />}
      onClick={onClick}
      iconPlacement="left"
      isDisabled={disabled}
      label={label}
      turquoise={turquoise}
    />
  );
};
