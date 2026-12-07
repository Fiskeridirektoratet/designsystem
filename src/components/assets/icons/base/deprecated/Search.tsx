import type { BaseIconProps } from "../../types";

export const Search = <T extends string>({
  primaryColor,
  secondaryColor,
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
    aria-label={ariaLabel || "Ikon med bilde av et forstørrelsesglass"}
  >
    <circle cx="10" cy="10" r="9" fill={primaryColor} />
    <path d="M14.5 14.5L22.5 22.5" stroke={primaryColor} strokeWidth="1.5" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M22.1463 22.8535C21.7558 23.2441 21.1226 23.2441 20.7321 22.8535L17.1463 19.2678C16.7558 18.8772 16.7558 18.2441 17.1463 17.8535L17.8534 17.1464C18.244 16.7559 18.8771 16.7559 19.2677 17.1464L22.8534 20.7322C23.244 21.1227 23.244 21.7559 22.8534 22.1464L22.1463 22.8535Z"
      fill={primaryColor}
    />
    <circle cx="10" cy="10" r="7" fill={secondaryColor} />
  </svg>
);
