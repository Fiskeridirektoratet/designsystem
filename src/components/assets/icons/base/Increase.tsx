import type { BaseIconProps } from "../types";

export const Increase = <T extends string>({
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
    aria-label={ariaLabel || "Pluss-ikon"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13 3C13 2.44772 12.5523 2 12 2C11.4477 2 11 2.44772 11 3V11H3C2.44772 11 2 11.4477 2 12C2 12.5523 2.44772 13 3 13H11V21C11 21.5523 11.4477 22 12 22C12.5523 22 13 21.5523 13 21V13H21C21.5523 13 22 12.5523 22 12C22 11.4477 21.5523 11 21 11H13V3Z"
      fill={primaryColor}
    />
  </svg>
);

export const IncreaseSmall = <T extends string>({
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
    aria-label={ariaLabel || "Pluss-ikon"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.82354 1.82353C8.82354 1.36871 8.45484 1 8.00001 1C7.54519 1 7.17648 1.36871 7.17648 1.82353V7.17646H7.17646V7.17648H1.82353C1.36871 7.17648 1 7.54519 1 8.00001C1 8.45484 1.36871 8.82354 1.82353 8.82354H7.17646L7.17646 14.1765C7.17646 14.6313 7.54516 15 7.99999 15C8.45481 15 8.82352 14.6313 8.82352 14.1765L8.82352 8.82354H8.82354V8.82352L14.1765 8.82352C14.6313 8.82352 15 8.45481 15 7.99999C15 7.54516 14.6313 7.17646 14.1765 7.17646L8.82354 7.17646V1.82353Z"
      fill={primaryColor}
    />
  </svg>
);
