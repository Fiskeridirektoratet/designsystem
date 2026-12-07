import type { BaseIconProps } from "../types";

export const Cancel = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
  ...rest
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av et kryss"}
    aria-hidden={ariaHidden}
    {...rest}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.7929 19.2929C18.1834 19.6834 18.8166 19.6834 19.2071 19.2929L19.2929 19.2071C19.6834 18.8166 19.6834 18.1834 19.2929 17.7929L13.5 12L19.2929 6.20711C19.6834 5.81658 19.6834 5.18342 19.2929 4.79289L19.2071 4.70711C18.8166 4.31658 18.1834 4.31658 17.7929 4.70711L12 10.5L6.20711 4.70711C5.81658 4.31658 5.18342 4.31658 4.79289 4.70711L4.70711 4.79289C4.31658 5.18342 4.31658 5.81658 4.70711 6.20711L10.5 12L4.70711 17.7929C4.31658 18.1834 4.31658 18.8166 4.70711 19.2071L4.79289 19.2929C5.18342 19.6834 5.81658 19.6834 6.20711 19.2929L12 13.5L17.7929 19.2929Z"
      fill={primaryColor}
    />
  </svg>
);

export const CancelSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et kryss"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.625 3.87497L6.75 7.99997L2.625 12.125C2.27983 12.4701 2.27982 13.0298 2.625 13.375C2.97018 13.7201 3.52983 13.7201 3.875 13.375L8 9.24997L12.125 13.375C12.4702 13.7201 13.0298 13.7201 13.375 13.375C13.7202 13.0298 13.7202 12.4701 13.375 12.125L9.25 7.99997L13.375 3.87497C13.7202 3.52979 13.7202 2.97015 13.375 2.62497C13.0298 2.27979 12.4702 2.27979 12.125 2.62497L8 6.74997L3.875 2.62497C3.52983 2.27979 2.97018 2.27979 2.625 2.62497C2.27982 2.97015 2.27983 3.52979 2.625 3.87497Z"
      fill={primaryColor}
    />
  </svg>
);
