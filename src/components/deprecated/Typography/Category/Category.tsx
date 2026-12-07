import clsx from "clsx";

import type { BaseTypographyProps } from "../../../data-presentation/Typography/TypographyTypes";

/**
 * @deprecated
 * Is replaced by the typography component with category as variant prop.
 */
export function Category({ children, className }: BaseTypographyProps) {
  return <span className={clsx("fdir-category", className)}>{children}</span>;
}
