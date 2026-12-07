import type { BaseIconProps } from "../types";

export const CForm = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bokstaven C"}
    aria-hidden={ariaHidden}
  >
    <rect
      x="0.75"
      y="0.75"
      width="22.5"
      height="22.5"
      rx="3.25"
      fill={secondaryColor}
      stroke={primaryColor}
      strokeWidth="1.5"
    />
    <path
      d="M11.942 17.168C13.692 17.168 14.854 16.314 15.554 14.858L14.056 13.976C13.734 14.858 13.048 15.53 11.942 15.53C10.57 15.53 9.688 14.578 9.688 12.898V11.358C9.688 9.692 10.57 8.698 11.942 8.698C13.034 8.698 13.65 9.286 13.93 10.154L15.512 9.314C14.826 7.802 13.692 7.06 11.942 7.06C9.366 7.06 7.728 8.894 7.728 12.184C7.728 15.474 9.366 17.168 11.942 17.168Z"
      fill={primaryColor}
    />
  </svg>
);

export const CFormSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bokstaven C"}
    aria-hidden={ariaHidden}
  >
    <rect
      x="0.5"
      y="0.5"
      width="15"
      height="15"
      rx="2.5"
      fill={secondaryColor}
      stroke={primaryColor}
    />
    <path
      d="M8.22202 11.62C9.47202 11.62 10.302 11.01 10.802 9.97L9.73202 9.34C9.50202 9.97 9.01202 10.45 8.22202 10.45C7.24202 10.45 6.61202 9.77 6.61202 8.57V7.47C6.61202 6.28 7.24202 5.57 8.22202 5.57C9.00202 5.57 9.44202 5.99 9.64202 6.61L10.772 6.01C10.282 4.93 9.47202 4.4 8.22202 4.4C6.38202 4.4 5.21202 5.71 5.21202 8.06C5.21202 10.41 6.38202 11.62 8.22202 11.62Z"
      fill={primaryColor}
    />
  </svg>
);
