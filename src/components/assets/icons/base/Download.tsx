import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Download = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for nedlastning"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M3 21V19C3 18.4477 3.44772 18 4 18C4.55228 18 5 18.4477 5 19V19.5C5 19.7761 5.22386 20 5.5 20H18.5C18.7761 20 19 19.7761 19 19.5V19C19 18.4477 19.4477 18 20 18C20.5523 18 21 18.4477 21 19V21C21 21.5523 20.5523 22 20 22H4C3.44772 22 3 21.5523 3 21Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13 12.0858L15.2929 9.79289C15.6834 9.40237 16.3166 9.40237 16.7071 9.79289C17.0976 10.1834 17.0976 10.8166 16.7071 11.2071L12 15.9142L7.29289 11.2071C6.90237 10.8166 6.90237 10.1834 7.29289 9.79289C7.68342 9.40237 8.31658 9.40237 8.70711 9.79289L11 12.0858V3C11 2.44771 11.4477 2 12 2C12.5523 2 13 2.44771 13 3V12.0858Z"
      fill={primaryColor}
    />
  </svg>
);

export const DownloadSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for nedlastning"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2 12.75V14C2 14.5523 2.44772 15 3 15H13C13.5523 15 14 14.5523 14 14V12.75C14 12.3358 13.6642 12 13.25 12C12.8358 12 12.5 12.3358 12.5 12.75V13.25C12.5 13.3881 12.3881 13.5 12.25 13.5H3.75C3.61193 13.5 3.5 13.3881 3.5 13.25V12.75C3.5 12.3358 3.16421 12 2.75 12C2.33579 12 2 12.3358 2 12.75Z"
      fill={primaryColor}
    />
    <path
      d="M11 6.5L8 9.5L5 6.5M8 1.75V9"
      stroke={primaryColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
