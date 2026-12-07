import type { BaseIconProps } from "../../types";

export const List = <T extends string>({
  primaryColor,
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
    aria-label={ariaLabel || "Ikon for liste"}
  >
    <rect x="7" y="2" width="15" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="2" width="3" height="2" rx="1" fill={primaryColor} />
    <rect x="7" y="8" width="15" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="8" width="3" height="2" rx="1" fill={primaryColor} />
    <rect x="7" y="14" width="15" height="2" rx="1" fill={primaryColor} />
    <rect x="7" y="20" width="15" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="14" width="3" height="2" rx="1" fill={primaryColor} />
    <rect x="2" y="20" width="3" height="2" rx="1" fill={primaryColor} />
  </svg>
);

export const ListSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for liste"}
  >
    <path
      d="M5 2C5 1.58579 5.33579 1.25 5.75 1.25H13.75C14.1642 1.25 14.5 1.58579 14.5 2V2C14.5 2.41421 14.1642 2.75 13.75 2.75H5.75C5.33579 2.75 5 2.41421 5 2V2Z"
      fill={primaryColor}
    />
    <rect x="1.5" y="1.25" width="2" height="1.5" rx="0.75" fill={primaryColor} />
    <path
      d="M5 6C5 5.58579 5.33579 5.25 5.75 5.25H13.75C14.1642 5.25 14.5 5.58579 14.5 6V6C14.5 6.41421 14.1642 6.75 13.75 6.75H5.75C5.33579 6.75 5 6.41421 5 6V6Z"
      fill={primaryColor}
    />
    <rect x="1.5" y="5.25" width="2" height="1.5" rx="0.75" fill={primaryColor} />
    <path
      d="M5 10C5 9.58579 5.33579 9.25 5.75 9.25H13.75C14.1642 9.25 14.5 9.58579 14.5 10V10C14.5 10.4142 14.1642 10.75 13.75 10.75H5.75C5.33579 10.75 5 10.4142 5 10V10Z"
      fill={primaryColor}
    />
    <path
      d="M5 14C5 13.5858 5.33579 13.25 5.75 13.25H13.75C14.1642 13.25 14.5 13.5858 14.5 14V14C14.5 14.4142 14.1642 14.75 13.75 14.75H5.75C5.33579 14.75 5 14.4142 5 14V14Z"
      fill={primaryColor}
    />
    <rect x="1.5" y="9.25" width="2" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="1.5" y="13.25" width="2" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);
