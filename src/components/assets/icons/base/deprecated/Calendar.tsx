import type { BaseIconProps } from "../../types";

export const Calendar = <T extends string>({
  primaryColor,
  secondaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av en kalender"}
    className={className}
  >
    <path
      d="M1 4C1 2.89543 1.89543 2 3 2H4C4.55228 2 5 1.55228 5 1V1C5 0.447715 5.44772 0 6 0V0C6.55228 0 7 0.447715 7 1V1C7 1.55228 7.44772 2 8 2H16C16.5523 2 17 1.55228 17 1V1C17 0.447715 17.4477 0 18 0V0C18.5523 0 19 0.447715 19 1V1C19 1.55228 19.4477 2 20 2H21C22.1046 2 23 2.89543 23 4V20C23 21.1046 22.1046 22 21 22H3C1.89543 22 1 21.1046 1 20V4Z"
      fill={primaryColor}
    />
    <path
      d="M3 9C3 8.44772 3.44772 8 4 8H20C20.5523 8 21 8.44772 21 9V19C21 19.5523 20.5523 20 20 20H4C3.44772 20 3 19.5523 3 19V9Z"
      fill={secondaryColor}
    />
  </svg>
);

export const CalendarSmall = <T extends string>({
  primaryColor,
  secondaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av en kalender"}
    className={className}
  >
    <path
      d="M0.500183 2.5C0.500183 1.94772 0.947898 1.5 1.50018 1.5H2.50018C2.9144 1.5 3.25018 1.16421 3.25018 0.75V0.75C3.25018 0.335786 3.58597 0 4.00018 0V0C4.4144 0 4.75018 0.335786 4.75018 0.75V0.75C4.75018 1.16421 5.08597 1.5 5.50018 1.5H10.5002C10.9144 1.5 11.2502 1.16421 11.2502 0.75V0.75C11.2502 0.335786 11.586 0 12.0002 0V0C12.4144 0 12.7502 0.335786 12.7502 0.75V0.75C12.7502 1.16421 13.086 1.5 13.5002 1.5H14.5002C15.0525 1.5 15.5002 1.94772 15.5002 2.5V14C15.5002 14.5523 15.0525 15 14.5002 15H1.50018C0.947898 15 0.500183 14.5523 0.500183 14V2.5Z"
      fill={primaryColor}
    />
    <path
      d="M2.00018 6C2.00018 5.72386 2.22404 5.5 2.50018 5.5H13.5002C13.7763 5.5 14.0002 5.72386 14.0002 6V13C14.0002 13.2761 13.7763 13.5 13.5002 13.5H2.50018C2.22404 13.5 2.00018 13.2761 2.00018 13V6Z"
      fill={secondaryColor}
    />
  </svg>
);
