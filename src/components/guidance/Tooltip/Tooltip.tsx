import clsx from "clsx";

import { ToolTipPortal } from "./ToolTipPortal";

export interface TooltipProps {
  /** Tooltip-teksten */
  value?: string;
  /** Plassering i forhold til musepeker */
  align?: "right" | "top" | "bottom" | "default";
  /** Om tooltip skal følge musepekeren */
  toolTipPortal?: boolean;
  id?: string;
}

export const Tooltip = (prop: TooltipProps) => {
  const tooltipClass = clsx("fdir-tooltip", {
    "fdir-tooltip-bottom": prop.align === "bottom",
    "fdir-tooltip-right": prop.align === "right",
    "fdir-tooltip-top": prop.align === "top",
    "fdir-tooltip": prop.align === "default",
  });

  return (
    <span className="fdir-tooltip-container">
      {prop.toolTipPortal ? (
        <ToolTipPortal>
          <div className={tooltipClass} role="tooltip" id={prop.id}>
            <span className="fdir-tooltip-text">{prop.value}</span>
          </div>
        </ToolTipPortal>
      ) : (
        <div className={tooltipClass} role="tooltip" id={prop.id}>
          <span className="fdir-tooltip-text">{prop.value}</span>
        </div>
      )}
    </span>
  );
};
