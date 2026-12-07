import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Table = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for tabell"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5 2C3.89543 2 3 2.89543 3 4V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V4C21 2.89543 20.1046 2 19 2H5ZM6 4C5.44772 4 5 4.44772 5 5V19C5 19.5523 5.44772 20 6 20H18C18.5523 20 19 19.5523 19 19V5C19 4.44772 18.5523 4 18 4H6Z"
      fill={primaryColor}
    />
    <rect x="11" y="3" width="2" height="18" fill={primaryColor} />
    <rect x="4" y="8" width="16" height="2" fill={primaryColor} />
    <rect x="4" y="14" width="16" height="2" fill={primaryColor} />
  </svg>
);

export const TableSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for tabell"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 3.5C15 2.67157 14.3284 2 13.5 2H2.5C1.67157 2 1 2.67157 1 3.5V12.5C1 13.3284 1.67157 14 2.5 14H13.5C14.3284 14 15 13.3284 15 12.5V3.5ZM13.5 4.25C13.5 3.83579 13.1642 3.5 12.75 3.5H3.25C2.83578 3.5 2.5 3.83579 2.5 4.25V11.75C2.5 12.1642 2.83578 12.5 3.25 12.5H12.75C13.1642 12.5 13.5 12.1642 13.5 11.75V4.25Z"
      fill={primaryColor}
    />
    <rect x="7.25" y="2.5" width="1.5" height="11" fill={primaryColor} />
    <rect x="2" y="7.25" width="12" height="1.5" fill={primaryColor} />
  </svg>
);
