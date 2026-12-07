import type { BaseIconProps } from "../types";

export const Hamburger = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
  ...rest
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for å illustrere meny"}
    aria-hidden={ariaHidden}
    {...rest}
  >
    <rect x="2" y="5" width="20" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="11" width="20" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="17" width="20" height="2" rx="1" fill={primaryColor} />
  </svg>
);
