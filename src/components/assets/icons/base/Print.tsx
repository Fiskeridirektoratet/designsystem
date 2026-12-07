import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Print = <T extends string>({
  primaryColor,
  secondaryColor,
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
    aria-label={ariaLabel || "Ikon med bilde av en printer"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4 5V4C4 2.89543 4.89543 2 6 2H18C19.1046 2 20 2.89543 20 4V5C20 5.55228 19.5523 6 19 6C18.4477 6 18 5.55228 18 5C18 4.44772 17.5523 4 17 4H7C6.44771 4 6 4.44772 6 5C6 5.55228 5.55228 6 5 6C4.44772 6 4 5.55228 4 5ZM2 9.5C2 8.39543 2.89543 7.5 4 7.5H20C21.1046 7.5 22 8.39543 22 9.5V14.5C22 15.3284 21.3284 16 20.5 16H20V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V16H3.5C2.67157 16 2 15.3284 2 14.5V9.5Z"
      fill={primaryColor}
    />
    <path
      d="M6 12H18V19C18 19.5523 17.5523 20 17 20H7C6.44772 20 6 19.5523 6 19V12Z"
      fill={secondaryColor}
    />
    <rect x="8" y="13.5" width="8" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="8" y="16.5" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <circle cx="19.5" cy="10" r="1" fill={secondaryColor} />
  </svg>
);

export const PrintSmall = <T extends string>({
  primaryColor,
  secondaryColor,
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
    aria-label={ariaLabel || "Ikon med bilde av en printer"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 3.25V2.5C2.5 1.67157 3.17157 1 4 1H12C12.8284 1 13.5 1.67157 13.5 2.5V3.25C13.5 3.66421 13.1642 4 12.75 4C12.3358 4 12 3.66421 12 3.25C12 2.83579 11.6642 2.5 11.25 2.5H4.75C4.33579 2.5 4 2.83579 4 3.25C4 3.66421 3.66421 4 3.25 4C2.83579 4 2.5 3.66421 2.5 3.25ZM1 6.5C1 5.67157 1.67157 5 2.5 5H13.5C14.3284 5 15 5.67157 15 6.5V10C15 10.5523 14.5523 11 14 11H13.5002V13.5C13.5002 14.3284 12.8287 15 12.0002 15H4.00024C3.17182 15 2.50024 14.3284 2.50024 13.5V11H2C1.44772 11 1 10.5523 1 10V6.5Z"
      fill={primaryColor}
    />
    <path
      d="M4 8H12V13C12 13.2761 11.7761 13.5 11.5 13.5H4.5C4.22386 13.5 4 13.2761 4 13V8Z"
      fill={secondaryColor}
    />
    <rect x="5.5" y="9" width="5" height="1" rx="0.5" fill={primaryColor} />
    <rect x="5.5" y="11" width="4" height="1" rx="0.5" fill={primaryColor} />
    <circle cx="13.25" cy="6.75" r="0.75" fill={secondaryColor} />
  </svg>
);
