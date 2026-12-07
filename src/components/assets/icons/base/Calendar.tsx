import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Calendar = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en kalender"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4 4C2.89543 4 2 4.89543 2 6V20C2 21.1046 2.89543 22 4 22H20C21.1046 22 22 21.1046 22 20V6C22 4.89543 21.1046 4 20 4H19C18.4477 4 18 3.55228 18 3C18 2.44772 17.5523 2 17 2C16.4477 2 16 2.44772 16 3C16 3.55228 15.5523 4 15 4H9C8.44772 4 8 3.55228 8 3C8 2.44772 7.55228 2 7 2C6.44772 2 6 2.44772 6 3C6 3.55228 5.55228 4 5 4H4ZM5 6C4.44772 6 4 6.44772 4 7V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V7C20 6.44772 19.5523 6 19 6H5Z"
      fill={primaryColor}
    />
    <rect x="6" y="8" width="12" height="2" rx="1" fill={primaryColor} />
  </svg>
);

export const CalendarSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en kalender"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 2.5C1.67157 2.5 1 3.17157 1 4V13.5C1 14.3284 1.67157 15 2.5 15H13.5C14.3284 15 15 14.3284 15 13.5V4C15 3.17157 14.3284 2.5 13.5 2.5H12.75C12.3358 2.5 12 2.16421 12 1.75C12 1.33579 11.6642 1 11.25 1C10.8358 1 10.5 1.33579 10.5 1.75C10.5 2.16421 10.1642 2.5 9.75 2.5H6.25C5.83579 2.5 5.5 2.16421 5.5 1.75C5.5 1.33579 5.16421 1 4.75 1C4.33579 1 4 1.33579 4 1.75C4 2.16421 3.66421 2.5 3.25 2.5H2.5ZM3.25 4C2.83579 4 2.5 4.33579 2.5 4.75V12.75C2.5 13.1642 2.83579 13.5 3.25 13.5H12.75C13.1642 13.5 13.5 13.1642 13.5 12.75V4.75C13.5 4.33579 13.1642 4 12.75 4H3.25Z"
      fill={primaryColor}
    />
    <path
      d="M4 6.25C4 5.83579 4.33579 5.5 4.75 5.5H11.25C11.6642 5.5 12 5.83579 12 6.25C12 6.66421 11.6642 7 11.25 7H4.75C4.33579 7 4 6.66421 4 6.25Z"
      fill={primaryColor}
    />
  </svg>
);
