import type { BaseIconProps } from "../../types";

/**
 * @deprecated
 * Possibly deprecated, no longer in design system
 * @see https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=18657%3A13067&t=ZBZwo0G7WR0J9rVD-4
 */
export const AddPerson = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å legge til person"}
  >
    <path
      d="M12 12C14.25 12 16.875 10.5 16.875 6.75C16.875 3.84938 15 1.5 12 1.5C9 1.5 7.125 3.84938 7.125 6.75C7.125 10.5 9.75 12 12 12Z"
      fill={primaryColor}
    />
    <path
      d="M12 14.25C6 14.25 3 17.84 3 20.5V21C3 21.5523 3.44772 22 4 22H20C20.5523 22 21 21.5523 21 21V20.5C21 17.84 18 14.25 12 14.25Z"
      fill={primaryColor}
    />
    <circle cx="18" cy="19" r="5" fill={secondaryColor} />
    <rect x="15" y="18.25" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="17.25" y="16" width="1.5" height="6" rx="0.75" fill={primaryColor} />
  </svg>
);
