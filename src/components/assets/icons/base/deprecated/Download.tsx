import type { BaseIconProps } from "../../types";

export const Download = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for nedlastning"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11 13L11 3L12 2L13 3L13 13H11Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.20711 10.2071C8.81658 9.81658 8.18342 9.81658 7.79289 10.2071L7.70711 10.2929C7.31658 10.6834 7.31658 11.3166 7.70711 11.7071L12 16L16.2929 11.7071C16.6834 11.3166 16.6834 10.6834 16.2929 10.2929L16.2071 10.2071C15.8166 9.81658 15.1834 9.81658 14.7929 10.2071L12 13L9.20711 10.2071Z"
      fill={primaryColor}
    />
    <path
      d="M2 21V19C2 18.4477 2.44772 18 3 18C3.55228 18 4 18.4477 4 19V19.5C4 19.7761 4.22386 20 4.5 20H19.5C19.7761 20 20 19.7761 20 19.5V19C20 18.4477 20.4477 18 21 18C21.5523 18 22 18.4477 22 19V21C22 21.5523 21.5523 22 21 22H3C2.44772 22 2 21.5523 2 21Z"
      fill={primaryColor}
    />
  </svg>
);
