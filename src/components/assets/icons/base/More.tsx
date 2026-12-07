import type { BaseIconProps } from "../types";

export const More = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tre prikker på en linje"}
    aria-hidden={ariaHidden}
  >
    <rect x="3" y="10" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="17" y="10" width="4" height="4" rx="2" fill={primaryColor} />
    <rect x="10" y="10" width="4" height="4" rx="2" fill={primaryColor} />
  </svg>
);

export const MoreSmall = <T extends string>({
  primaryColor,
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
    aria-label={ariaLabel || "Ikon med tre prikker på en linje"}
    aria-hidden={ariaHidden}
  >
    <rect x="2" y="6.66669" width="2.66667" height="2.66667" rx="1.33333" fill={primaryColor} />
    <rect
      x="11.3334"
      y="6.66669"
      width="2.66667"
      height="2.66667"
      rx="1.33333"
      fill={primaryColor}
    />
    <rect
      x="6.66663"
      y="6.66669"
      width="2.66667"
      height="2.66667"
      rx="1.33333"
      fill={primaryColor}
    />
  </svg>
);
