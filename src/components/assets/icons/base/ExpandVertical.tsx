import type { BaseIconProps } from "../types";

export const ExpandVertical = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker fra hverandre vertikalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M17.2071 16.2071L17.2929 16.2929C17.6834 16.6834 17.6834 17.3166 17.2929 17.7071L12 23L6.70711 17.7071C6.31658 17.3166 6.31658 16.6834 6.70711 16.2929L6.79289 16.2071C7.18342 15.8166 7.81658 15.8166 8.20711 16.2071L12 20L15.7929 16.2071C16.1834 15.8166 16.8166 15.8166 17.2071 16.2071Z"
      fill={primaryColor}
    />
    <path
      d="M6.79289 7.79289L6.70711 7.70711C6.31658 7.31658 6.31658 6.68342 6.70711 6.29289L12 1L17.2929 6.29289C17.6834 6.68342 17.6834 7.31658 17.2929 7.70711L17.2071 7.79289C16.8166 8.18342 16.1834 8.18342 15.7929 7.79289L12 4L8.20711 7.79289C7.81658 8.18342 7.18342 8.18342 6.79289 7.79289Z"
      fill={primaryColor}
    />
  </svg>
);

export const ExpandVerticalSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker fra hverandre vertikalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8 12.5L10.125 10.375C10.4702 10.0298 11.0298 10.0298 11.375 10.375C11.7202 10.7202 11.7202 11.2798 11.375 11.625L8 15L4.625 11.625C4.27982 11.2798 4.27982 10.7202 4.625 10.375C4.97018 10.0298 5.52982 10.0298 5.875 10.375L8 12.5Z"
      fill={primaryColor}
    />
    <path
      d="M8 3.5L5.875 5.625C5.52982 5.97018 4.97018 5.97018 4.625 5.625C4.27982 5.27982 4.27982 4.72018 4.625 4.375L8 1L11.375 4.375C11.7202 4.72018 11.7202 5.27982 11.375 5.625C11.0298 5.97018 10.4702 5.97018 10.125 5.625L8 3.5Z"
      fill={primaryColor}
    />
  </svg>
);
