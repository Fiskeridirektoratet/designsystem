import type { BaseIconProps } from "../types";

export const Conditions = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et dokument"}
    aria-hidden={ariaHidden}
  >
    <rect x="2" y="1" width="20" height="22" rx="2" fill={primaryColor} />
    <rect x="4" y="3" width="16" height="18" rx="1" fill={secondaryColor} />
    <rect x="6" y="5" width="11" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="6" y="8" width="10" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="6" y="11" width="12" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="6" y="17" width="7" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="6" y="14" width="12" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);
