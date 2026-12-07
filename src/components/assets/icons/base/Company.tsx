import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Company = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en koffert"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <rect x="16.5" y="6" width="1.5" height="14" fill={primaryColor} />
    <rect x="6" y="6" width="1.5" height="14" fill={primaryColor} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.5 4C7.5 2.89543 8.39543 2 9.5 2H14.5C15.6046 2 16.5 2.89543 16.5 4V6H20C21.1046 6 22 6.89543 22 8V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V8C2 6.89543 2.89543 6 4 6H7.5V4ZM9.5 6H14.5V5C14.5 4.44772 14.0523 4 13.5 4H10.5C9.94772 4 9.5 4.44772 9.5 5V6ZM4 9C4 8.44772 4.44772 8 5 8H19C19.5523 8 20 8.44772 20 9V17C20 17.5523 19.5523 18 19 18H5C4.44772 18 4 17.5523 4 17V9Z"
      fill={primaryColor}
    />
  </svg>
);

export const CompanySmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en koffert"}
    aria-hidden={ariaHidden}
  >
    <rect x="11" y="5" width="1" height="8" fill={primaryColor} />
    <rect x="4" y="5" width="1" height="8" fill={primaryColor} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5 2.5C5 1.67157 5.67157 1 6.5 1H9.5C10.3284 1 11 1.67157 11 2.5V4H13.5C14.3284 4 15 4.67157 15 5.5V12.5C15 13.3284 14.3284 14 13.5 14H2.5C1.67157 14 1 13.3284 1 12.5V5.5C1 4.67157 1.67157 4 2.5 4H5V2.5ZM6.5 4H9.5V3.25C9.5 2.83579 9.16421 2.5 8.75 2.5H7.25C6.83579 2.5 6.5 2.83579 6.5 3.25V4ZM2.5 6.25C2.5 5.83579 2.83579 5.5 3.25 5.5H12.75C13.1642 5.5 13.5 5.83579 13.5 6.25V11.75C13.5 12.1642 13.1642 12.5 12.75 12.5H3.25C2.83579 12.5 2.5 12.1642 2.5 11.75V6.25Z"
      fill={primaryColor}
    />
  </svg>
);
