import type { BaseIconProps } from "../types";

export const Loading = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å vise at noe lastes"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M3 12C3 11.4477 3.44772 11 4 11V11C4.55228 11 5 11.4477 5 12V12C5 12.5523 4.55228 13 4 13V13C3.44772 13 3 12.5523 3 12V12Z"
      fill={primaryColor}
    />
    <rect x="17" y="10" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="8" y="9" width="6" height="6" rx="3" fill={primaryColor} />
  </svg>
);
