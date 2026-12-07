import type { PropsWithChildren } from "react";

import clsx from "clsx";

export interface ButtonGroupPropsOld extends PropsWithChildren {
  className?: string;
}

/**
 * @deprecated
 * Replaced by the new `ButtonGroup` component which uses SecondaryButtons.
 */
export const ButtonGroupOld = (props: ButtonGroupPropsOld) => {
  const { children, className } = props;

  return children ? <div className={clsx("fdir-button-group", className)}>{children}</div> : null;
};
