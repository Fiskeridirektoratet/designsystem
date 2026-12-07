import type { BaseIconProps } from "../types";

export const Person = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for person"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M12 12C14.25 12 16.875 10.5 16.875 6.75C16.875 3.84937 15 1.5 12 1.5C9 1.5 7.125 3.84937 7.125 6.75C7.125 10.5 9.75 12 12 12Z"
      fill={primaryColor}
    />
    <path
      d="M12 14.25C6 14.25 3 17.84 3 20.5V21C3 21.5523 3.44772 22 4 22H20C20.5523 22 21 21.5523 21 21V20.5C21 17.84 18 14.25 12 14.25Z"
      fill={primaryColor}
    />
  </svg>
);

export const PersonSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for person"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8 8C9.5 8 11.25 7 11.25 4.5C11.25 2.56625 10 1 8 1C6 1 4.75 2.56625 4.75 4.5C4.75 7 6.5 8 8 8Z"
      fill={primaryColor}
    />
    <path
      d="M8 9.5C4 9.5 2 11.8933 2 13.6667V15C2 15.5523 2.44772 16 3 16H13C13.5523 16 14 15.5523 14 15V13.6667C14 11.8933 12 9.5 8 9.5Z"
      fill={primaryColor}
    />
  </svg>
);
