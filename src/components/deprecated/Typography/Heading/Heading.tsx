import type { ForwardedRef, ReactNode } from "react";
import { forwardRef } from "react";

import clsx from "clsx";

import type {
  HeadingTagTypes,
  SpacingValuesTypes,
} from "../../../data-presentation/Typography/TypographyTypes";

export interface HeadingProps {
  children?: ReactNode;
  className?: string;
  marginBefore?: SpacingValuesTypes;
  marginAfter?: SpacingValuesTypes;
  /** h3 og h4 har egen stiler når de er klikkbare */
  isClickable?: boolean;
}

export const generateHeading = (Tag: HeadingTagTypes, hasClickableVariant = false) => {
  const componentWithRef = forwardRef<HTMLHeadingElement, HeadingProps>(
    (props: HeadingProps, ref: ForwardedRef<HTMLHeadingElement>) => {
      const { children, className, marginBefore, marginAfter, isClickable } = props;

      return (
        <Tag
          className={clsx(
            "fdir-heading",
            { "fdir-heading--link": hasClickableVariant && isClickable },
            { [`fdir-typography-margin-start--${marginBefore}`]: marginBefore },
            { [`fdir-typography-margin-end--${marginAfter}`]: marginAfter },
            className,
          )}
          ref={ref}
        >
          {children}
        </Tag>
      );
    },
  );

  return componentWithRef;
};

/**
 * @deprecated
 * Is replaced by the typography component with h1 as variant prop.
 */
export const H1 = generateHeading("h1");

/**
 * @deprecated
 * Is replaced by the typography component with h2 as variant prop.
 */
export const H2 = generateHeading("h2");

/**
 * @deprecated
 * Is replaced by the typography component with h3 as variant prop.
 */
export const H3 = generateHeading("h3", true);

/**
 * @deprecated
 * Is replaced by the typography component with h4 as variant prop.
 */
export const H4 = generateHeading("h4", true);
