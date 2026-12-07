import type { BaseIconProps } from "../../types";

/**
 * @deprecated
 * Duplicate of Company/CompanySmall
 * Use CompanySmall instead
 */
export const Briefcase = <T extends string>({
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
