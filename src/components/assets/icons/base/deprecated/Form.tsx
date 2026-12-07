import type { BaseIconProps } from "../../types";

export const Form = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av skjema"}
  >
    <rect x="2" y="1" width="20" height="22" rx="2" fill={primaryColor} />
    <rect x="4" y="3" width="16" height="18" rx="1" fill={secondaryColor} />
    <circle cx="7" cy="7" r="1" fill={primaryColor} />
    <circle cx="7" cy="17" r="1" fill={primaryColor} />
    <circle cx="7" cy="12" r="1" fill={primaryColor} />
    <rect x="9.5" y="6.25" width="8.5" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="9.5" y="11.25" width="8.5" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="9.5" y="16.25" width="8.5" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);
