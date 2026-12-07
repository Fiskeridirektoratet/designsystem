import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const UploadFile = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å laste opp fil"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4 4C4 2.89543 4.89543 2 6 2H13.1716C13.702 2 14.2107 2.21071 14.5858 2.58579L19.4142 7.41421C19.7893 7.78929 20 8.29799 20 8.82843V11C20 11.5523 19.5523 12 19 12C18.4477 12 18 11.5523 18 11V9.41421C18 9.149 17.8946 8.89464 17.7071 8.70711L13.2929 4.29289C13.1054 4.10536 12.851 4 12.5858 4H7C6.44772 4 6 4.44772 6 5V19C6 19.5523 6.44772 20 7 20H11C11.5523 20 12 20.4477 12 21C12 21.5523 11.5523 22 11 22H6C4.89543 22 4 21.1046 4 20V4Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M18 14C17.4477 14 17 14.4477 17 15V17H15C14.4477 17 14 17.4477 14 18C14 18.5523 14.4477 19 15 19H17V21C17 21.5523 17.4477 22 18 22C18.5523 22 19 21.5523 19 21V19H21C21.5523 19 22 18.5523 22 18C22 17.4477 21.5523 17 21 17H19V15C19 14.4477 18.5523 14 18 14Z"
      fill={primaryColor}
    />
  </svg>
);

export const UploadFileSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å laste opp fil"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2.5 2.5C2.5 1.67157 3.17157 1 4 1H8.37868C8.7765 1 9.15804 1.15804 9.43934 1.43934L13.0607 5.06066C13.342 5.34197 13.5 5.7235 13.5 6.12132V7.25C13.5 7.66421 13.1642 8 12.75 8C12.3358 8 12 7.66421 12 7.25V6L8.5 2.5H4.75C4.33579 2.5 4 2.83579 4 3.25V12.75C4 13.1642 4.33579 13.5 4.75 13.5H7C7.41421 13.5 7.75 13.8358 7.75 14.25C7.75 14.6642 7.41421 15 7 15H4C3.17157 15 2.5 14.3284 2.5 13.5V2.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 9.5C11.5858 9.5 11.25 9.83579 11.25 10.25V11.5H10C9.58579 11.5 9.25 11.8358 9.25 12.25C9.25 12.6642 9.58579 13 10 13H11.25V14.25C11.25 14.6642 11.5858 15 12 15C12.4142 15 12.75 14.6642 12.75 14.25V13H14C14.4142 13 14.75 12.6642 14.75 12.25C14.75 11.8358 14.4142 11.5 14 11.5H12.75V10.25C12.75 9.83579 12.4142 9.5 12 9.5Z"
      fill={primaryColor}
    />
  </svg>
);
