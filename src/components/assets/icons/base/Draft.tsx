import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Draft = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon av et ark med blyant"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4 4C4 2.89543 4.89543 2 6 2H13.1716C13.702 2 14.2107 2.21071 14.5858 2.58579L17.2079 5.20788C17.6221 5.62209 17.6221 6.29366 17.2079 6.70788C16.7937 7.12209 16.1221 7.12209 15.7079 6.70788L13.2929 4.29289C13.1054 4.10536 12.851 4 12.5858 4H7C6.44772 4 6 4.44772 6 5V19C6 19.5523 6.44771 20 7 20L16.9999 20C17.5522 20 17.9999 19.5523 17.9999 19V15.3032C17.9999 15.1706 18.0526 15.0434 18.1464 14.9497L19.5732 13.5229C19.7307 13.3654 19.9999 13.4769 19.9999 13.6997V20C19.9999 21.1046 19.1045 22 17.9999 22H11.5028L11.5 22H6C4.89543 22 4 21.1046 4 20V4Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.3837 7.11612C21.8719 7.60427 21.8719 8.39573 21.3837 8.88388L13.6417 16.626C13.5481 16.7196 13.4369 16.7937 13.3145 16.8439L11.0536 17.7726C10.8483 17.8569 10.643 17.6517 10.7274 17.4464L11.656 15.1854C11.7063 15.063 11.7804 14.9518 11.8739 14.8583L19.616 7.11612C20.1041 6.62796 20.8956 6.62796 21.3837 7.11612Z"
      fill={primaryColor}
    />
  </svg>
);

export const DraftSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av et ark med blyant"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2.5 2.5C2.5 1.67157 3.17157 1 4 1H8.37868C8.7765 1 9.15804 1.15804 9.43934 1.43934L11.284 3.28402C11.5602 3.56016 11.5602 4.00788 11.284 4.28402C11.0079 4.56016 10.5602 4.56016 10.284 4.28402L8.5 2.5H4.75C4.33579 2.5 4 2.83579 4 3.25V12.75C4 13.1642 4.33579 13.5 4.75 13.5H11.25C11.6642 13.5 12 13.1642 12 12.75V10.15C12 10.0174 12.0527 9.88377 12.1464 9.79L13.0732 8.87C13.2307 8.71251 13.5 8.81727 13.5 9.04V13.5C13.5 14.3284 12.8284 15 12 15H4C3.17157 15 2.5 14.3284 2.5 13.5V2.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.5304 4.21967C14.8233 4.51256 14.8233 4.98744 14.5304 5.28033L8.62138 11.1893C8.56116 11.2496 8.49112 11.2991 8.41427 11.3358L7.13809 11.9453C6.92539 12.0468 6.70317 11.8246 6.80476 11.6119L7.41427 10.3358C7.45097 10.2589 7.50049 10.1889 7.56071 10.1287L13.4697 4.21967C13.7626 3.92678 14.2375 3.92678 14.5304 4.21967Z"
      fill={primaryColor}
    />
  </svg>
);
