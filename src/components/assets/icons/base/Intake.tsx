import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Intake = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for utslipp"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M12 2C12.5523 2 13 2.44772 13 3V12.1719L15.293 9.87891C15.6835 9.48838 16.3165 9.48838 16.707 9.87891C17.0975 10.2694 17.0975 10.9025 16.707 11.293L12 16L7.29297 11.293C6.90247 10.9025 6.90253 10.2694 7.29297 9.87891C7.68349 9.48838 8.31651 9.48838 8.70703 9.87891L11 12.1719V3C11 2.44772 11.4477 2 12 2Z"
      fill={primaryColor}
    />
    <path
      d="M2 12C2 11.4477 2.44772 11 3 11C3.55228 11 4 11.4477 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 11.4477 20.4477 11 21 11C21.5523 11 22 11.4477 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z"
      fill={primaryColor}
    />
  </svg>
);

export const IntakeSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for omstendigheter"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M7.24999 1.75C7.24999 1.33579 7.58578 1 7.99999 1C8.41421 1 8.74999 1.33579 8.74999 1.75V7.62952L10.4697 5.90979C10.7626 5.6169 11.2374 5.6169 11.5303 5.90979C11.8232 6.20268 11.8232 6.67744 11.5303 6.97034L7.99999 10.5006L4.41796 6.9137C4.17765 6.61911 4.19512 6.18439 4.46972 5.90979C4.74433 5.63519 5.17905 5.61772 5.47363 5.85803L7.24999 7.62952V1.75Z"
      fill={primaryColor}
    />
    <path
      d="M13.75 8.5C13.75 11.6756 11.1756 14.25 8 14.25C4.82436 14.25 2.25 11.6756 2.25 8.5"
      stroke={primaryColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
