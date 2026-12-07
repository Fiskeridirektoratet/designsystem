import { type ReactNode } from "react";

import { Tooltip } from "@fdir-react/components/guidance";

import "./HoverTooltipWrapper.scss";
import clsx from "clsx";

type Props = {
  children: ReactNode;
  tooltipText?: string;
  anchorRight?: boolean;
  id?: string;
};

export const HoverTooltipWrapper = ({
  children,
  tooltipText,
  anchorRight,
  id,
}: Props): ReactNode =>
  tooltipText ? (
    <div className={clsx("fdir-hover-tooltip-wrapper", { anchorRight })}>
      <Tooltip value={tooltipText} id={id} />
      {children}
    </div>
  ) : (
    children
  );
