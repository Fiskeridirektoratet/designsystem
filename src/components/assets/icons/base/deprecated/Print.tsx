import type { BaseIconProps } from "../../types";

export const Print = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en printer"}
  >
    <rect y="6" width="24" height="12" rx="1" fill={primaryColor} />
    <path
      d="M4 18H20V23C20 23.5523 19.5523 24 19 24H5C4.44772 24 4 23.5523 4 23V18Z"
      fill={primaryColor}
    />
    <path
      d="M6 12H18V21.5C18 21.7761 17.7761 22 17.5 22H6.5C6.22386 22 6 21.7761 6 21.5V12Z"
      fill={secondaryColor}
    />
    <rect x="8" y="14" width="8" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="8" y="17.5" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <path
      d="M20 1C20 0.447715 19.5523 0 19 0H5C4.44772 0 4 0.447716 4 1V4.5C4 4.77614 4.22386 5 4.5 5H5.5C5.77614 5 6 4.77614 6 4.5V2.5C6 2.22386 6.22386 2 6.5 2H17.5C17.7761 2 18 2.22386 18 2.5V4.5C18 4.77614 18.2239 5 18.5 5H19.5C19.7761 5 20 4.77614 20 4.5V1Z"
      fill={primaryColor}
    />
    <circle cx="21" cy="9" r="1" fill={secondaryColor} />
  </svg>
);

export const PrintSmall = <T extends string>({
  primaryColor,
  secondaryColor,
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
    aria-label={ariaLabel || "Ikon med bilde av en printer"}
  >
    <rect y="4" width="16" height="8" rx="0.666667" fill={primaryColor} />
    <path
      d="M2.50018 12H13.5002V15.3333C13.5002 15.7015 13.2017 16 12.8335 16H3.16685C2.79866 16 2.50018 15.7015 2.50018 15.3333V12Z"
      fill={primaryColor}
    />
    <path
      d="M4 8H12V14.1667C12 14.3508 11.8508 14.5 11.6667 14.5H4.33333C4.14924 14.5 4 14.3508 4 14.1667V8Z"
      fill={secondaryColor}
    />
    <rect x="5.5" y="9.5" width="5" height="1" rx="0.5" fill={primaryColor} />
    <rect x="5.5" y="12" width="4" height="1" rx="0.5" fill={primaryColor} />
    <path
      d="M13.5002 0.666667C13.5002 0.298477 13.2017 0 12.8335 0L3.16685 1.01328e-05C2.79866 1.01328e-05 2.50018 0.298487 2.50018 0.666677V2.66668C2.50018 2.85077 2.64942 3.00001 2.83352 3.00001H3.66685C3.85094 3.00001 4.00018 2.85077 4.00018 2.66668V1.83334C4.00018 1.64925 4.14942 1.50001 4.33352 1.50001L11.6668 1.5C11.8509 1.5 12.0002 1.64924 12.0002 1.83333V2.66667C12.0002 2.85076 12.1494 3 12.3335 3H13.1669C13.3509 3 13.5002 2.85076 13.5002 2.66667V0.666667Z"
      fill={primaryColor}
    />
    <circle cx="14" cy="6.00001" r="0.666667" fill={secondaryColor} />
  </svg>
);
