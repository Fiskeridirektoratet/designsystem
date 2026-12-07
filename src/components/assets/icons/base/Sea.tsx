import type { BaseIconProps } from "../types";

export const Sea = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av bølger"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2 18C2 18 4.39025 16.0369 6 16C8.46925 15.9435 9.53011 19 12 19C14.4699 19 15.5308 15.9435 18 16C19.6098 16.0369 22 18 22 18"
      stroke={primaryColor}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M2 13C2 13 4.39025 11.0369 6 11C8.46925 10.9435 9.53011 14 12 14C14.4699 14 15.5308 10.9435 18 11C19.6098 11.0369 22 13 22 13"
      stroke={primaryColor}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M2 8.00001C2 8.00001 4.39025 6.03688 6 6.00001C8.46925 5.94346 9.53011 9.00001 12 9.00001C14.4699 9.00001 15.5308 5.94346 18 6.00001C19.6098 6.03688 22 8.00001 22 8.00001"
      stroke={primaryColor}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
