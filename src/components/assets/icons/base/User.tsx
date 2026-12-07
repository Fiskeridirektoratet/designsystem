import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const User = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for bruker"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.875 6.75C16.875 10.5 14.25 12 12 12C9.75 12 7.125 10.5 7.125 6.75C7.125 3.84938 9 1.5 12 1.5C15 1.5 16.875 3.84938 16.875 6.75ZM3 20.5C3 17.84 6 14.25 12 14.25C18 14.25 21 17.84 21 20.5V21C21 21.5523 20.5523 22 20 22H4C3.44772 22 3 21.5523 3 21V20.5Z"
      fill={primaryColor}
    />
  </svg>
);

export const UserSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for bruker"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.25 4.5C11.25 7 9.5 8 8 8C6.5 8 4.75 7 4.75 4.5C4.75 2.56625 6 1 8 1C10 1 11.25 2.56625 11.25 4.5ZM2 13.6667C2 11.8933 4 9.5 8 9.5C12 9.5 14 11.8933 14 13.6667V14C14 14.5523 13.5523 15 13 15H3C2.44772 15 2 14.5523 2 14V13.6667Z"
      fill={primaryColor}
    />
  </svg>
);
