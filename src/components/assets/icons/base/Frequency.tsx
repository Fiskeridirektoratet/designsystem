import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Frequency = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tre stiplete linjer"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2 18C2 17.4477 2.44772 17 3 17H10C10.5523 17 11 17.4477 11 18C11 18.5523 10.5523 19 10 19H3C2.44772 19 2 18.5523 2 18Z"
      fill={primaryColor}
    />
    <path
      d="M13 18C13 17.4477 13.4477 17 14 17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H14C13.4477 19 13 18.5523 13 18Z"
      fill={primaryColor}
    />
    <rect x="2" y="11" width="5.25" height="2" rx="1" fill={primaryColor} />
    <rect x="16.75" y="11" width="5.25" height="2" rx="1" fill={primaryColor} />
    <rect x="9.25" y="11" width="5.5" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="5" width="3.5" height="2" rx="1" fill={primaryColor} />
    <rect x="7.5" y="5" width="3.5" height="2" rx="1" fill={primaryColor} />
    <rect x="13" y="5" width="3.5" height="2" rx="1" fill={primaryColor} />
    <rect x="18.5" y="5" width="3.5" height="2" rx="1" fill={primaryColor} />
  </svg>
);

export const FrequencySmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tre stiplete linjer"}
    aria-hidden={ariaHidden}
  >
    <rect x="1" y="11.5" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="9" y="11.5" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="1" y="2.5" width="2" height="2" rx="1" fill={primaryColor} />
    <rect x="5" y="2.5" width="2" height="2" rx="1" fill={primaryColor} />
    <rect x="9" y="2.5" width="2" height="2" rx="1" fill={primaryColor} />
    <rect x="13" y="2.5" width="2" height="2" rx="1" fill={primaryColor} />
    <rect x="1" y="7.25" width="3.25" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="6.25" y="7.25" width="3.5" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="11.75" y="7.25" width="3.25" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);
