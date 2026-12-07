import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Fullscreen = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for fullskjerm"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.99997 12H12V19C12 19.5523 11.5523 20 11 20C10.4477 20 9.99997 19.5523 9.99997 19V15.4142L4.70711 20.7071C4.31658 21.0976 3.68342 21.0976 3.29289 20.7071C2.90237 20.3166 2.90237 19.6834 3.29289 19.2929L8.58579 14H4.99997C4.44769 14 3.99997 13.5523 3.99997 13C3.99997 12.4477 4.44769 12 4.99997 12Z"
      fill={primaryColor}
    />
    <path
      d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H15C14.4477 20 14 19.5523 14 19C14 18.4477 14.4477 18 15 18H17.5C17.7761 18 18 17.7761 18 17.5V6.5C18 6.22386 17.7761 6 17.5 6H6.5C6.22386 6 6 6.22386 6 6.5V9C6 9.55228 5.55228 10 5 10C4.44772 10 4 9.55228 4 9V6Z"
      fill={primaryColor}
    />
  </svg>
);

export const FullscreenSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for fullskjerm"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.00002 12.25V8H3.75002C3.33581 8 3.00002 8.33579 3.00002 8.75C3.00002 9.16421 3.33581 9.5 3.75002 9.5H5.47783L1.97261 12.9667C1.6781 13.258 1.67548 13.7329 1.96675 14.0274C2.25802 14.3219 2.73289 14.3245 3.02739 14.0332L6.50002 10.5987V12.25C6.50002 12.6642 6.83581 13 7.25002 13C7.66424 13 8.00002 12.6642 8.00002 12.25Z"
      fill={primaryColor}
    />
    <path
      d="M3 3.5C3 2.67157 3.67157 2 4.5 2H12.5C13.3284 2 14 2.67157 14 3.5V11.5C14 12.3284 13.3284 13 12.5 13H10.225C9.8246 13 9.5 12.6754 9.5 12.275C9.5 11.8746 9.8246 11.55 10.225 11.55H11.75C12.1642 11.55 12.5 11.2142 12.5 10.8V4.25C12.5 3.83579 12.1642 3.5 11.75 3.5H5.25C4.83579 3.5 4.5 3.83579 4.5 4.25V5.75C4.5 6.16421 4.16421 6.5 3.75 6.5C3.33579 6.5 3 6.16421 3 5.75V3.5Z"
      fill={primaryColor}
    />
  </svg>
);
