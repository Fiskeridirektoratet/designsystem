import type { BaseIconProps } from "../../types";

export const Export = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for å eksportere"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13 5V15L12 16L11 15V5H13Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.7929 7.79289C15.1834 8.18342 15.8166 8.18342 16.2071 7.79289L16.2929 7.70711C16.6834 7.31658 16.6834 6.68342 16.2929 6.29289L12 2L7.70711 6.29289C7.31658 6.68342 7.31658 7.31658 7.70711 7.70711L7.79289 7.79289C8.18342 8.18342 8.81658 8.18342 9.20711 7.79289L12 5L14.7929 7.79289Z"
      fill={primaryColor}
    />
    <path
      d="M2 21V19C2 18.4477 2.44772 18 3 18C3.55228 18 4 18.4477 4 19V19.5C4 19.7761 4.22386 20 4.5 20H19.5C19.7761 20 20 19.7761 20 19.5V19C20 18.4477 20.4477 18 21 18C21.5523 18 22 18.4477 22 19V21C22 21.5523 21.5523 22 21 22H3C2.44772 22 2 21.5523 2 21Z"
      fill={primaryColor}
    />
  </svg>
);
