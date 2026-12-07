import type { BaseIconProps } from "../types";

export const Share = <T extends string>({
  primaryColor,
  secondaryColor,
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
    aria-label={ariaLabel || "Ikon for deling"}
    aria-hidden={ariaHidden}
  >
    <circle cx="18" cy="6" r="4" fill={primaryColor} />
    <circle cx="6" cy="12" r="4" fill={primaryColor} />
    <circle cx="18" cy="18" r="4" fill={primaryColor} />
    <path d="M6 12L18 6" stroke={primaryColor} strokeWidth="2" />
    <path d="M6 12L18 18" stroke={primaryColor} strokeWidth="2" />
    <circle cx="18" cy="18" r="2" fill={secondaryColor} />
    <circle cx="18" cy="6" r="2" fill={secondaryColor} />
    <circle cx="6" cy="12" r="2" fill={secondaryColor} />
  </svg>
);
