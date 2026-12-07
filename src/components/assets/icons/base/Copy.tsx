import type { BaseIconProps } from "../types";

export const Copy = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for kopi"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2 2C2 0.895431 2.89543 0 4 0H16C17.1046 0 18 0.895431 18 2V2C18 2.55228 17.5523 3 17 3V3C16.4477 3 16.0048 2.4573 15.5404 2.15844C15.3846 2.05817 15.1991 2 15 2H5C4.44772 2 4 2.44772 4 3V17C4 17.1991 4.05817 17.3846 4.15844 17.5404C4.4573 18.0048 5 18.4477 5 19V19C5 19.5523 4.55228 20 4 20V20C2.89543 20 2 19.1046 2 18V2Z"
      fill={primaryColor}
    />
    <path
      d="M6 6C6 4.89543 6.89543 4 8 4H20C21.1046 4 22 4.89543 22 6V22C22 23.1046 21.1046 24 20 24H8C6.89543 24 6 23.1046 6 22V6Z"
      fill={primaryColor}
    />
    <path
      d="M8 7C8 6.44772 8.44772 6 9 6H19C19.5523 6 20 6.44772 20 7V21C20 21.5523 19.5523 22 19 22H9C8.44772 22 8 21.5523 8 21V7Z"
      fill={secondaryColor}
    />
  </svg>
);

export const CopySmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for kopi"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4.5 4C4.5 3.44772 4.94772 3 5.5 3H13.5C14.0523 3 14.5 3.44772 14.5 4V15C14.5 15.5523 14.0523 16 13.5 16H5.5C4.94772 16 4.5 15.5523 4.5 15V4Z"
      fill={primaryColor}
    />
    <path
      d="M6 5C6 4.72386 6.22386 4.5 6.5 4.5H12.5C12.7761 4.5 13 4.72386 13 5V14C13 14.2761 12.7761 14.5 12.5 14.5H6.5C6.22386 14.5 6 14.2761 6 14V5Z"
      fill={secondaryColor}
    />
    <path
      d="M1.5 1C1.5 0.447715 1.94772 0 2.5 0H10.5C11.0523 0 11.5 0.447715 11.5 1V1.5C11.5 1.77614 11.2761 2 11 2H10.5C10.2239 2 10.0024 1.72865 9.7702 1.57922C9.69228 1.52909 9.59954 1.5 9.5 1.5H3.5C3.22386 1.5 3 1.72386 3 2V11C3 11.0995 3.02909 11.1923 3.07922 11.2702C3.22865 11.5024 3.5 11.7239 3.5 12L3.5 12.5C3.5 12.7761 3.27614 13 3 13H2.5C1.94772 13 1.5 12.5523 1.5 12V1Z"
      fill={primaryColor}
    />
  </svg>
);
