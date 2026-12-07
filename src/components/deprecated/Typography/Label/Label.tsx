import type { ReactElement } from "react";

import clsx from "clsx";

import type { BaseTypographyProps } from "../../../data-presentation/Typography/TypographyTypes";

interface LabelProps extends BaseTypographyProps {
  useLabelElement?: boolean;
  idFor?: string;
}

/**
 * @deprecated
 * Is replaced by the typography component with label as variant prop.
 */
export const Label = ({
  children,
  className,
  useLabelElement = false,
  idFor,
}: LabelProps): ReactElement => {
  if (useLabelElement) {
    return (
      <label className={clsx("fdir-label", className)} htmlFor={idFor}>
        <span className="required-asterisk">{children}</span>
      </label>
    );
  }
  return (
    <span className={clsx("fdir-label", className)}>
      <span className="required-asterisk">{children}</span>
    </span>
  );
};
