import type { BaseIconProps } from "../types";

export const SettingsFilter = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for innstillingsfilter"}
    aria-hidden={ariaHidden}
  >
    <circle cx="7" cy="7" r="4" fill={primaryColor} />
    <rect x="3" y="15.5" width="12" height="3" rx="1.5" fill={primaryColor} />
    <rect x="9" y="5.5" width="12" height="3" rx="1.5" fill={primaryColor} />
    <circle cx="17" cy="17" r="4" fill={primaryColor} />
    <circle cx="17" cy="17" r="2" fill={secondaryColor} />
    <circle cx="7" cy="7" r="2" fill={secondaryColor} />
  </svg>
);

export const SettingsFilterSmall = <T extends string>({
  primaryColor,
  secondaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for innstillingsfilter"}
    aria-hidden={ariaHidden}
  >
    <circle cx="4.5" cy="4.5" r="3" fill={primaryColor} />
    <rect x="1.5" y="10.5" width="9" height="2" rx="1" fill={primaryColor} />
    <rect x="5.5" y="3.5" width="9" height="2" rx="1" fill={primaryColor} />
    <circle cx="11.5" cy="11.5" r="3" fill={primaryColor} />
    <circle cx="11.5" cy="11.5" r="1.5" fill={secondaryColor} />
    <circle cx="4.5" cy="4.5" r="1.5" fill={secondaryColor} />
  </svg>
);
