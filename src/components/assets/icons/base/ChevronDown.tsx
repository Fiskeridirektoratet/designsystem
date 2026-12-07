import type { BaseIconProps } from "../types";

export const ChevronDown = <T extends string>({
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
    aria-label={ariaLabel || "Chevron som peker nedover"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M15.2071 1.20711L15.2929 1.29289C15.6834 1.68342 15.6834 2.31658 15.2929 2.70711L8 10L0.707107 2.70711C0.316583 2.31658 0.316583 1.68342 0.707108 1.29289L0.792893 1.20711C1.18342 0.816582 1.81658 0.816583 2.20711 1.20711L8 7L13.7929 1.20711C14.1834 0.816582 14.8166 0.816583 15.2071 1.20711Z"
      fill={primaryColor}
    />
  </svg>
);

export const ChevronDownSmall = <T extends string>({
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
    aria-label={ariaLabel || "Chevron som peker nedover"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8 9.5L12.125 5.375C12.4702 5.02982 13.0298 5.02982 13.375 5.375C13.7202 5.72018 13.7202 6.27982 13.375 6.625L8 12L2.625 6.625C2.27982 6.27982 2.27982 5.72018 2.625 5.375C2.97018 5.02982 3.52982 5.02982 3.875 5.375L8 9.5Z"
      fill={primaryColor}
    />
  </svg>
);
