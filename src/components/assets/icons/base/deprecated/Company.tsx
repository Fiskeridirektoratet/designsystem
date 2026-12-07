import type { BaseIconProps } from "../../types";

export const Company = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en koffert"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9 3C7.89543 3 7 3.89543 7 5V8H9V6C9 5.44772 9.44772 5 10 5H14C14.5523 5 15 5.44772 15 6V8H17V5C17 3.89543 16.1046 3 15 3H9Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 10C0 8.89543 0.895431 8 2 8H4V24H2C0.89543 24 0 23.1046 0 22V10ZM5.5 24H18.5V8H5.5V24ZM20 24V8H22C23.1046 8 24 8.89543 24 10V22C24 23.1046 23.1046 24 22 24H20Z"
      fill={primaryColor}
    />
  </svg>
);

export const CompanySmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av en koffert"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.5 2C4.94772 2 4.5 2.44772 4.5 3V5H6V4C6 3.72386 6.22386 3.5 6.5 3.5H9.5C9.77614 3.5 10 3.72386 10 4V5H11.5V3C11.5 2.44772 11.0523 2 10.5 2H5.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 6C0 5.44771 0.447715 5 1 5H3V16H1C0.447715 16 0 15.5523 0 15V6ZM4 16H12V5H4V16ZM13 16V5H15C15.5523 5 16 5.44772 16 6V15C16 15.5523 15.5523 16 15 16H13Z"
      fill={primaryColor}
    />
  </svg>
);
