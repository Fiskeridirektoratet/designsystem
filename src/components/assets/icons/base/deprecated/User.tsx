import type { BaseIconProps } from "../../types";

export const User = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for bruker"}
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
