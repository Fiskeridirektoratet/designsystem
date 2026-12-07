import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Import = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å importere"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M19 21.0001C20.1046 21.0001 21 20.1047 21 19.0001L21.0001 4.99861C21.0001 4.44632 20.5524 4 20.0001 4C19.4478 4 19.0001 4.44771 19.0001 5L19 18.0001C19 18.5524 18.5523 19.0001 18 19.0001H5C4.44772 19.0001 4 19.4478 4 20.0001C4 20.5524 4.44772 21.0001 5 21.0001H19ZM4.29289 4.29289C4.68342 3.90237 5.31658 3.90237 5.70711 4.29289L13 11.5858V7C13 6.44772 13.4477 6 14 6C14.5523 6 15 6.44772 15 7V14C15 14.5523 14.5523 15 14 15H7C6.44772 15 6 14.5523 6 14C6 13.4477 6.44772 13 7 13H11.5858L4.29289 5.70711C3.90237 5.31658 3.90237 4.68342 4.29289 4.29289Z"
      fill={primaryColor}
    />
  </svg>
);

export const ImportSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å importere"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.5 2.75C14.5 2.33579 14.1642 2 13.75 2C13.3358 2 13 2.33579 13 2.75V12.25C13 12.6642 12.6642 13 12.25 13H2.75C2.33579 13 2 13.3358 2 13.75C2 14.1642 2.33579 14.5 2.75 14.5H13C13.8284 14.5 14.5 13.8284 14.5 13V2.75ZM2.96967 2.96967C3.26256 2.67678 3.73744 2.67678 4.03033 2.96967L9 7.93934V5.25C9 4.83579 9.33579 4.5 9.75 4.5C10.1642 4.5 10.5 4.83579 10.5 5.25V9.5C10.5 10.0523 10.0523 10.5 9.5 10.5H5.25C4.83579 10.5 4.5 10.1642 4.5 9.75C4.5 9.33579 4.83579 9 5.25 9H7.93934L2.96967 4.03033C2.67678 3.73744 2.67678 3.26256 2.96967 2.96967Z"
      fill={primaryColor}
    />
  </svg>
);
