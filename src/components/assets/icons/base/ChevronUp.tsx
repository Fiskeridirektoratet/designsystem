import type { BaseIconProps } from "../types";

export const ChevronUp = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="10"
    viewBox="0 0 16 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Chevron som peker oppover"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M0.792893 9.29289L0.707107 9.20711C0.316582 8.81658 0.316582 8.18342 0.707106 7.79289L8 0.5L15.2929 7.79289C15.6834 8.18342 15.6834 8.81658 15.2929 9.20711L15.2071 9.29289C14.8166 9.68342 14.1834 9.68342 13.7929 9.29289L8 3.5L2.20711 9.29289C1.81658 9.68342 1.18342 9.68342 0.792893 9.29289Z"
      fill={primaryColor}
    />
  </svg>
);

export const ChevronUpSmall = <T extends string>({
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
    aria-label={ariaLabel || "Chevron som peker oppover"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8 7.25L3.875 11.375C3.52982 11.7202 2.97018 11.7202 2.625 11.375C2.27982 11.0298 2.27982 10.4702 2.625 10.125L8 4.75L13.375 10.125C13.7202 10.4702 13.7202 11.0298 13.375 11.375C13.0298 11.7202 12.4702 11.7202 12.125 11.375L8 7.25Z"
      fill={primaryColor}
    />
  </svg>
);
