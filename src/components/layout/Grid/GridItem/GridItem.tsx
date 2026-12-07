import React, { forwardRef } from "react";

import clsx from "clsx";

export type GridItemProps = {
  children?: React.ReactNode;
  className?: string;
  colSpanMobile?: number;
  colStartMobile?: number;
  colSpanTablet?: number;
  colStartTablet?: number;
  colSpan?: number;
  colStart?: number;
  isCentered?: boolean;
  isFluid?: boolean;
  isHiddenOnMobile?: boolean;
  isHorizontallyCentered?: boolean;
  isVerticallyCentered?: boolean;
  /** Horisontal alignment */
  justifySelf?: "start" | "center" | "end" | "stretch";
  /** Horisontal alignment på mobil. Om ikke angitt brukes <code>justifySelf</code>. */
  justifySelfMobile?: "start" | "center" | "end" | "stretch";
  alignSelf?: "start" | "center" | "end" | "stretch";
  /** Skjuler RowItem dersom det ikke har noe innhold.
   * Nyttig for å unngå row-gaps på tomme rader. */
  removeWhenEmpty?: boolean;
  rowSpanMobile?: number;
  rowSpanTablet?: number;
  rowSpan?: number;
};

/**
 * GridItem er en kolonne i et Grid.
 * GridItem skal alltid være direkte under et Grid.
 * @example
 * <Grid>
 *  <GridItem colSpan={6}>...</GridItem>
 *  <GridItem colSpan={6}>...</GridItem>
 * </Grid>
 */
export const GridItem = forwardRef<HTMLDivElement, GridItemProps>(
  (
    {
      children,
      className,
      colSpanMobile = 4,
      colStartMobile,
      colSpanTablet,
      colStartTablet,
      colSpan = 12,
      colStart,
      isCentered,
      isFluid,
      isHiddenOnMobile,
      isHorizontallyCentered,
      isVerticallyCentered,
      removeWhenEmpty,
      rowSpanMobile,
      rowSpanTablet,
      rowSpan,
      justifySelf,
      justifySelfMobile,
      alignSelf,
    },
    ref,
  ) => {
    const hasMobileColSpan = colSpanMobile && !colStartMobile;
    const hasMobileColStart = colStartMobile && colSpanMobile;
    const hasTabletColSpan = (colSpanTablet && !colStartTablet) || (colSpan && !colStart);
    const hasTabletColStart = (colStartTablet && colSpanTablet) || (colStart && colSpan);
    const tabletColSpan = colSpanTablet || colSpan;
    const tabletColStart = colStartTablet || colStart;
    const hasColSpan = colSpan && !colStart;
    const hasColStart = colStart && colSpan;
    const hasMobileRowSpan = !!rowSpanMobile;
    const hasTabletRowSpan = !!(rowSpanTablet || rowSpan);
    const tabletRowSpan = rowSpanTablet || rowSpan;
    const hasRowSpan = !!rowSpan;

    return (
      <div
        className={clsx(
          "fdir-grid-item",
          {
            "fdir-grid-item--horizontally-centered": isHorizontallyCentered || isCentered,
            "fdir-grid-item--vertically-centered": isVerticallyCentered || isCentered,
            "fdir-grid-item--hidden-on-mobile": isHiddenOnMobile,
            "fdir-grid-item--remove-when-empty": removeWhenEmpty,

            [`fdir-grid-item--justify-${justifySelf}`]: justifySelf,
            [`fdir-grid-item--justify-mobile-${justifySelfMobile}`]: justifySelfMobile,
            [`fdir-grid-item--align-${alignSelf}`]: alignSelf,
            [`fdir-grid-item--sm-col-span-${colSpanMobile}`]: hasMobileColSpan,
            [`fdir-grid-item--sm-col-start-${colStartMobile}-span-${colSpanMobile}`]:
              hasMobileColStart,
            [`fdir-grid-item--md-col-span-${tabletColSpan}`]: hasTabletColSpan,
            [`fdir-grid-item--md-col-start-${tabletColStart}-span-${tabletColSpan}`]:
              hasTabletColStart,
            [`fdir-grid-item--lg-col-span-${colSpan}`]: hasColSpan,
            [`fdir-grid-item--lg-col-start-${colStart}-span-${colSpan}`]: hasColStart,

            [`fdir-grid-item--sm-row-span-${rowSpanMobile}`]: hasMobileRowSpan,
            [`fdir-grid-item--md-row-span-${tabletRowSpan}`]: hasTabletRowSpan,
            [`fdir-grid-item--lg-row-span-${rowSpan}`]: hasRowSpan,
          },
          className,
        )}
        ref={ref}
      >
        {isFluid ? <div className="fdir-grid-item__fluid-wrapper">{children}</div> : children}
      </div>
    );
  },
);
