import type { BaseIconProps } from "../../types";

/**
 * @deprecated
 * Possibly deprecated, no longer in design system
 * @see https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=18657%3A13067&t=ZBZwo0G7WR0J9rVD-4
 */
export const Clear = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et kryss"}
  >
    <circle cx="12" cy="12" r="11" fill="#E8ECF0" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.62509 8.87497L10.7501 12L7.62509 15.125C7.27992 15.4701 7.27992 16.0298 7.62509 16.375C7.97027 16.7201 8.52992 16.7201 8.87509 16.375L12.0001 13.25L15.1251 16.375C15.4703 16.7202 16.0299 16.7201 16.3751 16.375C16.7203 16.0298 16.7203 15.4701 16.3751 15.125L13.2501 12L16.3751 8.87497C16.7203 8.52979 16.7203 7.97015 16.3751 7.62497C16.0299 7.27979 15.4703 7.27979 15.1251 7.62497L12.0001 10.75L8.87509 7.62497C8.52992 7.27979 7.97027 7.27979 7.62509 7.62497C7.27992 7.97015 7.27992 8.52979 7.62509 8.87497Z"
      fill={primaryColor}
    />
  </svg>
);
