import type { BaseIconProps } from "../types";

export const Hide = <T extends string>({
  primaryColor,
  secondaryColor,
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
    aria-label={ariaLabel || "Ikon med bilde av et øye med en strek over"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 20C18.6274 20 24 13 24 12C24 11 18.6274 4 12 4C5.37258 4 0 11 0 12C0 13 5.37258 20 12 20Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 18C17.5228 18 22 12 22 12C22 12 17.5228 6 12 6C6.47715 6 2 12 2 12C2 12 6.47715 18 12 18Z"
      fill={secondaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15.6469 10.3543C15.8737 10.8562 16 11.4134 16 12C16 14.2091 14.2091 16 12 16C11.4134 16 10.8562 15.8737 10.3543 15.6469L15.6469 10.3543ZM12 8C12.9711 8 13.8615 8.34609 14.5543 8.92166C14.4657 9.00963 14.3719 9.103 14.2737 9.20076L13.5422 9.9311C13.4115 10.0618 13.277 10.1964 13.1396 10.334L12.7195 10.7548C12.506 10.9688 12.2881 11.1874 12.0686 11.4076L11.6287 11.8492C10.6198 12.8623 9.62262 13.8658 8.92968 14.5635C8.34908 13.8691 8 12.9753 8 12C8 9.79086 9.79086 8 12 8Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.70711 17.7929C2.31658 18.1834 2.31658 18.8166 2.70711 19.2071L2.79289 19.2929C3.18342 19.6834 3.81658 19.6834 4.20711 19.2929L19.2929 4.20711C19.6834 3.81658 19.6834 3.18342 19.2929 2.79289L19.2071 2.70711C18.8166 2.31658 18.1834 2.31658 17.7929 2.70711L2.70711 17.7929Z"
      fill={primaryColor}
    />
  </svg>
);
