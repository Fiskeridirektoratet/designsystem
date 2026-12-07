import type { BaseIconProps } from "../types";

export const Land = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av fjell"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M11.3492 11.1878L12.0709 11.8064L12.7253 11.117L20.0187 3.4329L23 6.41421V21H1.66667L8.29571 8.57054L11.3492 11.1878Z"
      stroke={primaryColor}
      strokeWidth="2"
    />
    <path
      d="M9.12015 9.30002L16.5002 15.6"
      stroke={primaryColor}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
