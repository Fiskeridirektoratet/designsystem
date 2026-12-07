// oxlint-disable eslint/no-unused-vars
import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Minus = <T extends string>({
  // @ts-expect-error old
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for minus"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <rect x="4" y="11" width="16" height="2" rx="1" fill="#14426B" />
  </svg>
);

export const MinusSmall = <T extends string>({
  // @ts-expect-error old
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for plus"}
    aria-hidden={ariaHidden}
  >
    <rect x="2" y="7.25" width="12" height="1.5" rx="0.75" fill="#14426B" />
  </svg>
);
