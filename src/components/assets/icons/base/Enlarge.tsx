import type { BaseIconProps } from "../types";

export const Enlarge = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for forstørring"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M23 2C23.5523 2 24 2.44772 24 3V21C24 21.5523 23.5523 22 23 22H16.5C16.2239 22 16 21.7761 16 21.5V20.5C16 20.2239 16.2239 20 16.5 20H21.5C21.7761 20 22 19.7761 22 19.5V4.5C22 4.22386 21.7761 4 21.5 4H2.5C2.22386 4 2 4.22386 2 4.5V7.5C2 7.77614 1.77614 8 1.5 8H0.5C0.223858 8 0 7.77614 0 7.5V3C0 2.44772 0.447715 2 1 2H23Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1 10C0.447715 10 0 10.4477 0 11V21C0 21.5523 0.447716 22 1 22H13C13.5523 22 14 21.5523 14 21V11C14 10.4477 13.5523 10 13 10H1ZM2.5 12C2.22386 12 2 12.2239 2 12.5V19.5C2 19.7761 2.22386 20 2.5 20H11.5C11.7761 20 12 19.7761 12 19.5V12.5C12 12.2239 11.7761 12 11.5 12H2.5Z"
      fill="#728CA6"
    />
  </svg>
);
