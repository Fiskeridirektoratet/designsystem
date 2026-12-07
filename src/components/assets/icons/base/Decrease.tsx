import type { BaseIconProps } from "../types";

export const Decrease = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å minimere"}
    aria-hidden={ariaHidden}
  >
    <rect x="2" y="11" width="20" height="2" rx="1" fill={primaryColor} />
  </svg>
);

export const DecreaseSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å minimere"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1 7.85C1 7.38056 1.38056 7 1.85 7H14.15C14.6194 7 15 7.38056 15 7.85C15 8.31944 14.6194 8.7 14.15 8.7H1.85C1.38056 8.7 1 8.31944 1 7.85Z"
      fill={primaryColor}
    />
  </svg>
);
