import clsx from "clsx";

import { Body, type BodyProps } from "../Body";

/**
 * @deprecated
 * Is replaced by the typography component with description as variant prop.
 */
export const Description = (props: BodyProps) => {
  const { children, className, ...rest } = props;

  return (
    <Body {...rest} className={clsx("fdir-description", className)}>
      {children}
    </Body>
  );
};
