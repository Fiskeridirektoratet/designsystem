import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Edit = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av blyant for redigering"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fill={primaryColor}
      d="M10 19.25a.75.75 0 0 1 .75-.75h9.5a.75.75 0 0 1 0 1.5h-9.5a.75.75 0 0 1-.75-.75"
    ></path>
    <path
      fill={primaryColor}
      fillRule="evenodd"
      d="M20.56 5.56a1.5 1.5 0 1 0-2.12-2.12l-1.147 1.146 2.121 2.121zm-1.853 1.854-2.121-2.121L5.439 16.439C4.854 17.025 4 20 4 20s2.975-.854 3.56-1.44z"
      clipRule="evenodd"
    ></path>
  </svg>
);

export const EditSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av blyant for redigering"}
    aria-hidden={ariaHidden}
  >
    <rect width="7" height="1" x="7" y="13" fill={primaryColor} rx="0.5"></rect>
    <path
      fill={primaryColor}
      fillRule="evenodd"
      d="M13.707 3.707a1 1 0 1 0-1.414-1.414l-1.146 1.146 1.414 1.415zm-1.853 1.854-1.415-1.415-7.146 7.147C2.903 11.683 2 14 2 14s2.317-.902 2.707-1.293z"
      clipRule="evenodd"
    ></path>
  </svg>
);
