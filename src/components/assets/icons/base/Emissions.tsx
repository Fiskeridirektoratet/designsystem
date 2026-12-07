import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Emissions = <T extends string>({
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
      d="M22 12C22 12.5523 21.5523 13 21 13C20.4477 13 20 12.5523 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 12.5523 3.55228 13 3 13C2.44772 13 2 12.5523 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
      fill={primaryColor}
    />
    <path
      d="M12 8C12.5523 8 13 8.44772 13 9V18.1719L15.293 15.8789C15.6835 15.4884 16.3165 15.4884 16.707 15.8789C17.0975 16.2694 17.0975 16.9025 16.707 17.293L12 22L7.29297 17.293C6.90247 16.9025 6.90253 16.2694 7.29297 15.8789C7.68349 15.4884 8.31651 15.4884 8.70703 15.8789L11 18.1719V9C11 8.44772 11.4477 8 12 8Z"
      fill={primaryColor}
    />
  </svg>
);

export const EmissionsSmall = <T extends string>({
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
      d="M13.75 7.5C13.75 4.32436 11.1756 1.75 8 1.75C4.82436 1.75 2.25 4.32436 2.25 7.5"
      stroke={primaryColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M7.25012 6.25C7.25012 5.83579 7.5859 5.5 8.00012 5.5C8.41433 5.5 8.75012 5.83579 8.75012 6.25V12.1294L10.4698 10.4097C10.7627 10.1168 11.2375 10.1168 11.5304 10.4097C11.8233 10.7026 11.8233 11.1773 11.5304 11.4702L8.00012 15.0005L4.46984 11.4702L4.41809 11.4136C4.17778 11.119 4.19524 10.6843 4.46984 10.4097C4.74445 10.1351 5.17917 10.1176 5.47375 10.3579L5.53039 10.4097L7.25012 12.1294V6.25Z"
      fill={primaryColor}
    />
  </svg>
);
