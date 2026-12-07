import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Complaint = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for klage"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6 2C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8.82843C20 8.29799 19.7893 7.78929 19.4142 7.41421L14.5858 2.58579C14.2107 2.21071 13.702 2 13.1716 2H6ZM7 4C6.44772 4 6 4.44772 6 5V19C6 19.5523 6.44772 20 7 20H17C17.5523 20 18 19.5523 18 19V9.41421C18 9.149 17.8946 8.89464 17.7071 8.70711L13.2929 4.29289C13.1054 4.10536 12.851 4 12.5858 4H7Z"
      fill={primaryColor}
    />
    <circle cx="12" cy="16.25" r="1.25" fill={primaryColor} />
    <rect x="11" y="7.5" width="2" height="6" rx="1" fill={primaryColor} />
  </svg>
);

export const ComplaintSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for klage"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4 1C3.17157 1 2.5 1.67157 2.5 2.5V13.5C2.5 14.3284 3.17157 15 4 15H12C12.8284 15 13.5 14.3284 13.5 13.5V6.12132C13.5 5.7235 13.342 5.34197 13.0607 5.06066L9.43934 1.43934C9.15804 1.15804 8.7765 1 8.37868 1H4ZM4.75 2.5C4.33579 2.5 4 2.83579 4 3.25V12.75C4 13.1642 4.33579 13.5 4.75 13.5H11.25C11.6642 13.5 12 13.1642 12 12.75V6L8.5 2.5H4.75Z"
      fill={primaryColor}
    />
    <rect x="7" y="9.75" width="2" height="2" rx="1" fill={primaryColor} />
    <path
      d="M7.26001 5.75C7.26001 5.33579 7.5958 5 8.01001 5C8.42422 5 8.76001 5.33579 8.76001 5.75V7.75C8.76001 8.16421 8.42422 8.5 8.01001 8.5C7.5958 8.5 7.26001 8.16421 7.26001 7.75V5.75Z"
      fill={primaryColor}
    />
  </svg>
);
