import type { BaseIconProps } from "../types";

export const ExpandHorizontal = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker fra hverandre horisontalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M16.2071 6.79289L16.2929 6.70711C16.6834 6.31658 17.3166 6.31658 17.7071 6.70711L23 12L17.7071 17.2929C17.3166 17.6834 16.6834 17.6834 16.2929 17.2929L16.2071 17.2071C15.8166 16.8166 15.8166 16.1834 16.2071 15.7929L20 12L16.2071 8.20711C15.8166 7.81658 15.8166 7.18342 16.2071 6.79289Z"
      fill={primaryColor}
    />
    <path
      d="M7.79289 17.2071L7.70711 17.2929C7.31658 17.6834 6.68342 17.6834 6.29289 17.2929L1 12L6.29289 6.70711C6.68342 6.31658 7.31658 6.31658 7.70711 6.70711L7.79289 6.79289C8.18342 7.18342 8.18342 7.81658 7.79289 8.20711L4 12L7.79289 15.7929C8.18342 16.1834 8.18342 16.8166 7.79289 17.2071Z"
      fill={primaryColor}
    />
  </svg>
);

export const ExpandHorizontalSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker fra hverandre horisontalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M12.5 8L10.375 5.875C10.0298 5.52982 10.0298 4.97018 10.375 4.625C10.7202 4.27982 11.2798 4.27982 11.625 4.625L15 8L11.625 11.375C11.2798 11.7202 10.7202 11.7202 10.375 11.375C10.0298 11.0298 10.0298 10.4702 10.375 10.125L12.5 8Z"
      fill={primaryColor}
    />
    <path
      d="M3.5 8L5.625 10.125C5.97018 10.4702 5.97018 11.0298 5.625 11.375C5.27982 11.7202 4.72018 11.7202 4.375 11.375L1 8L4.375 4.625C4.72018 4.27982 5.27982 4.27982 5.625 4.625C5.97018 4.97018 5.97018 5.52982 5.625 5.875L3.5 8Z"
      fill={primaryColor}
    />
  </svg>
);
