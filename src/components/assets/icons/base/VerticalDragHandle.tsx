import type { BaseIconProps } from "../types";

export const VerticalDragHandle = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for sorteringshåndtak"}
    aria-hidden={ariaHidden}
  >
    <rect x="7" y="4" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="7" y="10" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="7" y="16" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="13" y="4" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="13" y="10" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="13" y="16" width="4" height="4" rx="2" fill={primaryColor} />
  </svg>
);
