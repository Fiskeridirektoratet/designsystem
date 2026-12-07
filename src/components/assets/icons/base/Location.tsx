import type { BaseIconProps } from "../types";

export const Location = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å peke på et punkt"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 24C12 24 21 17 21 10C21 5.02944 16.9706 1 12 1C7.02944 1 3 5.02944 3 10C3 17 12 24 12 24ZM12 16C15.3137 16 18 13.3137 18 10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10C6 13.3137 8.68629 16 12 16Z"
      fill={primaryColor}
    />
  </svg>
);

export const LocationSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å peke på et punkt"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 16C8 16 14 11.3334 14 6.66669C14 3.35298 11.3137 0.666687 8 0.666687C4.68629 0.666687 2 3.35298 2 6.66669C2 11.3334 8 16 8 16ZM8 10.6667C10.2091 10.6667 12 8.87583 12 6.66669C12 4.45755 10.2091 2.66669 8 2.66669C5.79086 2.66669 4 4.45755 4 6.66669C4 8.87583 5.79086 10.6667 8 10.6667Z"
      fill={primaryColor}
    />
  </svg>
);
