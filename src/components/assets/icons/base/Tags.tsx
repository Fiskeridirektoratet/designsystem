import type { BaseIconProps } from "../types";

export const Tags = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="25"
    height="24"
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av merkelapp"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.4144 12.0001C0.633351 12.7812 0.63335 14.0475 1.4144 14.8285L8.58598 22.0001C9.36704 22.7812 10.6334 22.7812 11.4144 22.0001L22.4143 10.9999C22.7894 10.6248 23.0001 10.1161 23.0001 9.5857V2.414C23.0001 1.30942 22.1047 0.413991 21.0001 0.414001L13.8289 0.414066C13.2985 0.414071 12.7898 0.624781 12.4147 0.999848L1.4144 12.0001ZM3.45724 12.7072C3.06671 13.0977 3.06671 13.7309 3.45724 14.1214L9.29306 19.9572C9.68359 20.3477 10.3168 20.3477 10.7073 19.9572L20.7071 9.95718C20.8947 9.76965 21 9.51529 21 9.25008V3.41432C21 2.86204 20.5523 2.41432 20 2.41432H14.1643C13.8991 2.41432 13.6448 2.51968 13.4572 2.70721L3.45724 12.7072Z"
      fill={primaryColor}
    />
    <rect x="16" y="4" width="3" height="3" rx="1.5" fill={primaryColor} />
  </svg>
);
