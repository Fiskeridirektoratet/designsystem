import type { BaseIconProps } from "../types";

export const CollapseVertical = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker mot hverandre vertikalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M17.2071 3.20711L17.2929 3.29289C17.6834 3.68342 17.6834 4.31658 17.2929 4.70711L12 10L6.70711 4.70711C6.31658 4.31658 6.31658 3.68342 6.70711 3.29289L6.79289 3.20711C7.18342 2.81658 7.81658 2.81658 8.20711 3.20711L12 7L15.7929 3.20711C16.1834 2.81658 16.8166 2.81658 17.2071 3.20711Z"
      fill={primaryColor}
    />
    <path
      d="M6.79289 20.7929L6.70711 20.7071C6.31658 20.3166 6.31658 19.6834 6.70711 19.2929L12 14L17.2929 19.2929C17.6834 19.6834 17.6834 20.3166 17.2929 20.7071L17.2071 20.7929C16.8166 21.1834 16.1834 21.1834 15.7929 20.7929L12 17L8.20711 20.7929C7.81658 21.1834 7.18342 21.1834 6.79289 20.7929Z"
      fill={primaryColor}
    />
  </svg>
);

export const CollapseVerticalSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker mot hverandre vertikalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8 4L10.125 1.875C10.4702 1.52982 11.0298 1.52982 11.375 1.875C11.7202 2.22018 11.7202 2.77982 11.375 3.125L8 6.5L4.625 3.125C4.27982 2.77982 4.27982 2.22018 4.625 1.875C4.97018 1.52982 5.52982 1.52982 5.875 1.875L8 4Z"
      fill={primaryColor}
    />
    <path
      d="M8 12L5.875 14.125C5.52982 14.4702 4.97018 14.4702 4.625 14.125C4.27982 13.7798 4.27982 13.2202 4.625 12.875L8 9.5L11.375 12.875C11.7202 13.2202 11.7202 13.7798 11.375 14.125C11.0298 14.4702 10.4702 14.4702 10.125 14.125L8 12Z"
      fill={primaryColor}
    />
  </svg>
);
