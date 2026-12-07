import type { CSSProperties, PropsWithChildren } from "react";

import clsx from "clsx";

export type GridGapSize = "none" | "xs" | "s" | "m" | "l" | "xl" | "xxl";

export interface GridProps extends PropsWithChildren {
  columnGap?: GridGapSize;
  columns?: number;
  columnsMobile?: number;
  columnsTablet?: number;
  gap?: GridGapSize;
  rowGap?: GridGapSize;
  style?: CSSProperties;
  className?: string;
}

export const Grid = ({
  children,
  className,
  columnGap,
  columns = 12,
  columnsMobile = 4,
  columnsTablet,
  gap = "m",
  rowGap,
  style,
}: GridProps) => (
  <div
    style={style}
    className={clsx(
      "fdir-grid",
      `fdir-grid--column-gap-${columnGap || gap}`,
      `fdir-grid--row-gap-${rowGap || gap}`,
      `fdir-grid--sm-columns-${columnsMobile}`,
      `fdir-grid--md-columns-${columnsTablet || columns}`,
      `fdir-grid--lg-columns-${columns}`,
      className,
    )}
  >
    {children}
  </div>
);
