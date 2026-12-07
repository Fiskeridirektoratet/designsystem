import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const SubUnit = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bokstaven U"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" fill="white" stroke={primaryColor} />
    <path
      d="M9.898 7.22803V13.234C9.898 13.9994 10.0427 14.5734 10.332 14.956C10.6307 15.3387 11.13 15.53 11.83 15.53C12.53 15.53 13.0247 15.3387 13.314 14.956C13.6127 14.5734 13.762 13.9994 13.762 13.234V7.22803H15.582V12.996C15.582 13.7147 15.512 14.3354 15.372 14.858C15.2413 15.3807 15.0267 15.8147 14.728 16.16C14.4293 16.5054 14.0373 16.762 13.552 16.93C13.076 17.0887 12.4973 17.168 11.816 17.168C11.1253 17.168 10.542 17.0887 10.066 16.93C9.59934 16.762 9.21667 16.5054 8.918 16.16C8.61934 15.8147 8.40467 15.3807 8.274 14.858C8.14334 14.3354 8.078 13.7147 8.078 12.996V7.22803H9.898Z"
      fill="#04294D"
    />
  </svg>
);

export const SubUnitSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bokstaven U"}
    aria-hidden={ariaHidden}
  >
    <rect
      x="0.375"
      y="0.375"
      width="15.25"
      height="15.25"
      rx="2.625"
      fill="white"
      stroke={primaryColor}
      strokeWidth="0.75"
    />
    <path
      d="M6.61787 4.52002V8.81002C6.61787 9.35669 6.7212 9.76669 6.92787 10.04C7.1412 10.3134 7.49787 10.45 7.99787 10.45C8.49787 10.45 8.8512 10.3134 9.05787 10.04C9.2712 9.76669 9.37787 9.35669 9.37787 8.81002V4.52002H10.6779V8.64002C10.6779 9.15335 10.6279 9.59669 10.5279 9.97002C10.4345 10.3434 10.2812 10.6534 10.0679 10.9C9.85454 11.1467 9.57454 11.33 9.22787 11.45C8.88787 11.5634 8.47454 11.62 7.98787 11.62C7.49454 11.62 7.07787 11.5634 6.73787 11.45C6.40454 11.33 6.1312 11.1467 5.91787 10.9C5.70454 10.6534 5.5512 10.3434 5.45787 9.97002C5.36454 9.59669 5.31787 9.15335 5.31787 8.64002V4.52002H6.61787Z"
      fill="#04294D"
    />
  </svg>
);
