import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Export = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å eksportere"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3 19C3 20.1046 3.89543 21 5 21L19.0015 21.0001C19.5538 21.0001 20.0001 20.5524 20.0001 20.0001C20.0001 19.4478 19.5524 19.0001 19.0001 19.0001L6 19C5.44772 19 5 18.5523 5 18V5C5 4.44772 4.55228 4 4 4C3.44772 4 3 4.44772 3 5V19ZM11 5C11 4.44772 11.4477 4 12 4H19C19.5523 4 20 4.44772 20 5V12C20 12.5523 19.5523 13 19 13C18.4477 13 18 12.5523 18 12V7.41422L9.70711 15.7072C9.31659 16.0978 8.68342 16.0978 8.2929 15.7072C7.90237 15.3167 7.90237 14.6835 8.29289 14.293L16.5858 6H12C11.4477 6 11 5.55228 11 5Z"
      fill={primaryColor}
    />
  </svg>
);

export const ExportSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å eksportere"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.5 2.75C1.5 2.33579 1.83579 2 2.25 2C2.66421 2 3 2.33579 3 2.75V12.25C3 12.6642 3.33579 13 3.75 13H13.25C13.6642 13 14 13.3358 14 13.75C14 14.1642 13.6642 14.5 13.25 14.5H3C2.17157 14.5 1.5 13.8284 1.5 13V2.75ZM8 2.75C8 2.33579 8.33579 2 8.75 2H13C13.5523 2 14 2.44772 14 3V7.25C14 7.66421 13.6642 8 13.25 8C12.8358 8 12.5 7.66421 12.5 7.25V4.56066L6.53033 10.5303C6.23744 10.8232 5.76256 10.8232 5.46967 10.5303C5.17678 10.2374 5.17678 9.76256 5.46967 9.46967L11.4393 3.5H8.75C8.33579 3.5 8 3.16421 8 2.75Z"
      fill={primaryColor}
    />
  </svg>
);
