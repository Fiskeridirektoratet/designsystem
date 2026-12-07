import type { BaseIconProps } from "../types";

export const Boat = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en båt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M0 22V14.5C0 14.2239 0.223858 14 0.5 14H7.69722C7.89465 14 8.08766 13.9416 8.25192 13.8321L13.7481 10.1679C13.9123 10.0584 14.1054 10 14.3028 10H24C24 19.6 18.6667 22 16 22H0Z"
      fill={primaryColor}
    />
    <path d="M5 14V7L2.5 4.5" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" />
    <path
      d="M11 13V6H19.5C19.7761 6 20 6.22386 20 6.5V7L18 11"
      stroke={primaryColor}
      strokeWidth="2"
    />
  </svg>
);

export const BoatSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en båt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M0 14.6667V9.66669C0 9.48259 0.149239 9.33335 0.333334 9.33335H5.13148C5.2631 9.33335 5.39177 9.2944 5.50128 9.22139L9.16538 6.77865C9.2749 6.70565 9.40357 6.66669 9.53518 6.66669H16C16 13.0667 12.4444 14.6667 10.6667 14.6667H0Z"
      fill={primaryColor}
    />
    <path
      d="M3.00016 9.66665V4.99998L1.5 3.5"
      stroke={primaryColor}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M6.99982 9V4H12.9165C13.1006 4 13.2498 4.14924 13.2498 4.33333V4.75L12 7.33333"
      stroke={primaryColor}
      strokeWidth="1.5"
    />
  </svg>
);
