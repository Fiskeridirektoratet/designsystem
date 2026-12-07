import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Log = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for logg"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16 3.5C15.4477 3.5 14.9752 3.01777 14.6131 2.60076C14.0711 1.97659 13.0355 1.5 12 1.5C10.9645 1.5 9.92893 1.97659 9.38692 2.60076C9.02481 3.01777 8.55228 3.5 8 3.5H6C4.89543 3.5 4 4.39543 4 5.5V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V5.5C20 4.39543 19.1046 3.5 18 3.5H16ZM7 5.5C6.44772 5.5 6 5.94771 6 6.5V19C6 19.5523 6.44772 20 7 20H17C17.5523 20 18 19.5523 18 19V6.5C18 5.94772 17.5523 5.5 17 5.5H7Z"
      fill={primaryColor}
    />
    <rect x="8" y="7.5" width="7" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="8" y="10.5" width="8" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="8" y="13.5" width="7" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="8" y="16.5" width="4" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);

export const LogSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for logg"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.5 2.5C10.9477 2.5 10.4971 2.01767 10.1653 1.57621C9.68447 0.936633 8.77132 0.5 7.99999 0.5C7.22867 0.5 6.31552 0.936633 5.83473 1.57621C5.50287 2.01767 5.05228 2.5 4.49999 2.5H3.5C2.67157 2.5 2 3.1679 2 3.99633L2.00004 13.5038C2.00004 14.3323 2.67161 15 3.50004 15H12.5001C13.3285 15 14.0001 14.3323 14.0001 13.5038L14 3.99632C14 3.16789 13.3285 2.5 12.5 2.5H11.5ZM4.24987 4C3.83566 4 3.49987 4.33579 3.49987 4.75V12.75C3.49987 13.1642 3.83566 13.5 4.24987 13.5H11.7499C12.1641 13.5 12.4999 13.1642 12.4999 12.75V4.75C12.4999 4.33579 12.1641 4 11.7499 4H4.24987Z"
      fill={primaryColor}
    />
    <rect x="5" y="5.5" width="5.5" height="1" rx="0.5" fill={primaryColor} />
    <rect x="5" y="8" width="6" height="1" rx="0.5" fill={primaryColor} />
    <rect x="5" y="10.5" width="4" height="1" rx="0.5" fill={primaryColor} />
  </svg>
);
