import type { BaseIconProps } from "../types";

export const Check = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon av et hakemerke"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M5.25 13.6875L9.9375 18.375C11.8125 14 15.25 9.625 20.25 5.25"
      stroke={primaryColor}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon av et hakemerke"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M3.5 9.125L6.625 12.25C7.875 9.33333 10.1667 6.41667 13.5 3.5"
      stroke={primaryColor}
      strokeWidth="1.752"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
