import type { BaseIconProps } from "../types";

export const CollapseHorizontal = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker mot hverandre horisontalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M3.20711 6.79289L3.29289 6.70711C3.68342 6.31658 4.31658 6.31658 4.70711 6.70711L10 12L4.70711 17.2929C4.31658 17.6834 3.68342 17.6834 3.29289 17.2929L3.20711 17.2071C2.81658 16.8166 2.81658 16.1834 3.20711 15.7929L7 12L3.20711 8.20711C2.81658 7.81658 2.81658 7.18342 3.20711 6.79289Z"
      fill={primaryColor}
    />
    <path
      d="M20.7929 17.2071L20.7071 17.2929C20.3166 17.6834 19.6834 17.6834 19.2929 17.2929L14 12L19.2929 6.70711C19.6834 6.31658 20.3166 6.31658 20.7071 6.70711L20.7929 6.79289C21.1834 7.18342 21.1834 7.81658 20.7929 8.20711L17 12L20.7929 15.7929C21.1834 16.1834 21.1834 16.8166 20.7929 17.2071Z"
      fill={primaryColor}
    />
  </svg>
);

export const CollapseHorizontalSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med to haker som perker mot hverandre horisontalt"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4 8L1.875 5.875C1.52982 5.52982 1.52982 4.97018 1.875 4.625C2.22018 4.27982 2.77982 4.27982 3.125 4.625L6.5 8L3.125 11.375C2.77982 11.7202 2.22018 11.7202 1.875 11.375C1.52982 11.0298 1.52982 10.4702 1.875 10.125L4 8Z"
      fill={primaryColor}
    />
    <path
      d="M12 8L14.125 10.125C14.4702 10.4702 14.4702 11.0298 14.125 11.375C13.7798 11.7202 13.2202 11.7202 12.875 11.375L9.5 8L12.875 4.625C13.2202 4.27982 13.7798 4.27982 14.125 4.625C14.4702 4.97018 14.4702 5.52982 14.125 5.875L12 8Z"
      fill={primaryColor}
    />
  </svg>
);
