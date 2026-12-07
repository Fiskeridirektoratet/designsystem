import type { ReactNode } from "react";

import clsx from "clsx";

/**
 * Hjelpekomponent for å legge padding rundt innhold i en `<GridItem />`.
 * @example
 * <Grid>
 *  <GridItem colSpan={6}>
 *    <GridItemPadding>
 *      <div>...</div>
 *    </GridItemPadding>
 *  </GridItem>
 * </Grid>
 */
export const GridItemPadding = ({
  children,
  isCentered = false,
}: {
  children: ReactNode;
  isCentered?: boolean;
}) => (
  <div
    className={clsx("fdir-grid-item-padding", {
      "fdir-grid-item-padding--centered": isCentered,
    })}
  >
    {children}
  </div>
);
