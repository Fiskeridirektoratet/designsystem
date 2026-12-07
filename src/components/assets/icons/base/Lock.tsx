import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Lock = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for lås"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.5 11C5.39543 11 4.5 11.8954 4.5 13V20C4.5 21.1046 5.39543 22 6.5 22H17.5C18.6046 22 19.5 21.1046 19.5 20V13C19.5 11.8954 18.6046 11 17.5 11H6.5ZM7.5 13C6.94772 13 6.5 13.4477 6.5 14V19C6.5 19.5523 6.94772 20 7.5 20H16.5C17.0523 20 17.5 19.5523 17.5 19V14C17.5 13.4477 17.0523 13 16.5 13H7.5Z"
      fill={primaryColor}
    />
    <path
      d="M7.5 12V7.5C7.5 5.01472 9.51472 3 12 3C14.4853 3 16.5 5.01472 16.5 7.5V8"
      stroke={primaryColor}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M16.5 7.5V11.5" stroke={primaryColor} strokeWidth="2" />
  </svg>
);

export const LockSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for lås"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.47368 7C3.65979 7 3 7.65979 3 8.47368V13.5263C3 14.3402 3.65979 15 4.47368 15H11.5263C12.3402 15 13 14.3402 13 13.5263V8.47368C13 7.65979 12.3402 7 11.5263 7H4.47368ZM5.23696 8.5C4.83001 8.5 4.50012 8.82989 4.50012 9.23684V12.7632C4.50012 13.1701 4.83001 13.5 5.23696 13.5H10.7633C11.1702 13.5 11.5001 13.1701 11.5001 12.7632V9.23684C11.5001 8.82989 11.1702 8.5 10.7633 8.5H5.23696Z"
      fill={primaryColor}
    />
    <path
      d="M10.75 4.5C10.75 2.98122 9.51878 1.75 8 1.75C6.48122 1.75 5.25 2.98122 5.25 4.5V7.5"
      stroke={primaryColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path d="M10.75 4.5V7.5" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
