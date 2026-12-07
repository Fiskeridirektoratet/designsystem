import type { BaseIconProps } from "../types";

export const BForm = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bokstaven B"}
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
      d="M8.148 17H13.104C14.546 17 15.624 15.768 15.624 14.2C15.624 12.534 14.364 11.932 13.51 11.918V11.834C14.406 11.778 15.26 11.218 15.26 9.734C15.26 8.222 14.28 7.228 12.67 7.228H8.148V17ZM9.996 12.814H12.572C13.272 12.814 13.692 13.206 13.692 13.892V14.368C13.692 15.054 13.272 15.432 12.572 15.432H9.996V12.814ZM9.996 8.796H12.278C12.95 8.796 13.342 9.174 13.342 9.832V10.266C13.342 10.91 12.95 11.302 12.278 11.302H9.996V8.796Z"
      fill={primaryColor}
    />
  </svg>
);

export const BFormSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bokstaven B"}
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
      d="M5.50457 11.5H9.04457C10.0746 11.5 10.8446 10.62 10.8446 9.5C10.8446 8.31 9.94457 7.88 9.33457 7.87V7.81C9.97457 7.77 10.5846 7.37 10.5846 6.31C10.5846 5.23 9.88457 4.52 8.73457 4.52H5.50457V11.5ZM6.82457 8.51H8.66457C9.16457 8.51 9.46457 8.79 9.46457 9.28V9.62C9.46457 10.11 9.16457 10.38 8.66457 10.38H6.82457V8.51ZM6.82457 5.64H8.45457C8.93457 5.64 9.21457 5.91 9.21457 6.38V6.69C9.21457 7.15 8.93457 7.43 8.45457 7.43H6.82457V5.64Z"
      fill={primaryColor}
    />
  </svg>
);
