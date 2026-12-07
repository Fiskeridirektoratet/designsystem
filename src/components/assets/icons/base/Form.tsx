import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Form = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av skjema"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.3837 7.11612C21.8719 7.60427 21.8719 8.39573 21.3837 8.88388L13.6417 16.626C13.5481 16.7196 13.4369 16.7937 13.3145 16.8439L11.0536 17.7726C10.8483 17.8569 10.643 17.6517 10.7274 17.4464L11.656 15.1854C11.7063 15.063 11.7804 14.9518 11.8739 14.8583L19.616 7.11612C20.1041 6.62796 20.8956 6.62796 21.3837 7.11612Z"
      fill={primaryColor}
    />
    <path
      d="M3 4.00001C3 2.89543 3.89543 2 5 2L16 2.00002C17.1046 2.00002 18 2.89545 18 4.00002V5.69664C18 5.82924 17.9473 5.95642 17.8535 6.05019L16.4268 7.47697C16.2693 7.63446 16 7.52291 16 7.30019V5.00002C16 4.44774 15.5523 4.00002 15 4.00002H6C5.44771 4.00002 5 4.44774 5 5.00002V19C5 19.5523 5.44771 20 6 20C9.08845 20 11.8848 20 15 20C15.5523 20 16 19.5523 16 19V17.3032C16 17.1706 16.0527 17.0435 16.1464 16.9497L17.5732 15.5229C17.7307 15.3654 18 15.477 18 15.6997V20C18 21.1046 17.1046 22 16 22H5.00003C3.89546 22 3.00003 21.1046 3.00003 20L3 4.00001Z"
      fill={primaryColor}
    />
    <rect x="7" y="6" width="7" height="2" rx="1" fill={primaryColor} />
    <path
      d="M7 11C7 10.4477 7.44772 10 8 10H11.5C12.0523 10 12.5 10.4477 12.5 11C12.5 11.5523 12.0523 12 11.5 12H8C7.44772 12 7 11.5523 7 11Z"
      fill={primaryColor}
    />
  </svg>
);

export const FormSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av skjema"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.5304 4.21967C14.8233 4.51256 14.8233 4.98744 14.5304 5.28033L8.62138 11.1893C8.56116 11.2496 8.49112 11.2991 8.41427 11.3358L7.13809 11.9453C6.92539 12.0468 6.70317 11.8246 6.80476 11.6119L7.41427 10.3358C7.45097 10.2589 7.50049 10.1889 7.56071 10.1287L13.4697 4.21967C13.7626 3.92678 14.2375 3.92678 14.5304 4.21967Z"
      fill={primaryColor}
    />
    <path
      d="M11 1C11.8284 1 12.5 1.67157 12.5 2.5V2.87142C12.5 3.0049 12.4471 3.13237 12.3523 3.22631C12.1489 3.42783 11.7689 3.80449 11.4274 4.14404C11.2695 4.30109 11 4.18917 11 3.96645V3.25C11 2.83579 10.6642 2.5 10.25 2.5H4.25C3.83579 2.5 3.5 2.83579 3.5 3.25V12.75C3.5 13.1642 3.83579 13.5 4.25 13.5H10.25C10.6642 13.5 11 13.1642 11 12.75V11.1471C11 11.0145 11.0527 10.8873 11.1464 10.7936L12.0732 9.86678C12.2307 9.70928 12.5 9.82083 12.5 10.0436V13.5C12.5 14.3284 11.8284 15 11 15H3.5C2.67157 15 2 14.3284 2 13.5V2.5C2 1.67157 2.67157 1 3.5 1H11Z"
      fill={primaryColor}
    />
    <rect x="5" y="4" width="4.5" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="5" y="7" width="2.5" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);
