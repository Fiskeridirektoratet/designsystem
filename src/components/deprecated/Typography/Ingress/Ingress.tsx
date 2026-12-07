import clsx from "clsx";

import type { BaseTypographyProps } from "../../../data-presentation/Typography/TypographyTypes";

/**
 * @deprecated
 * Is replaced by the typography component with ingress as variant prop.
 */
function Ingress({ children, className }: BaseTypographyProps) {
  return <div className={clsx("fdir-ingress", className)}>{children}</div>;
}

export default Ingress;
