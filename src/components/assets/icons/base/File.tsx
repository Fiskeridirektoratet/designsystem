import type { BaseIconProps } from "../types";

export const File = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for fil"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M5 4C5 3.44772 5.44772 3 6 3H13.5858C13.851 3 14.1054 3.10536 14.2929 3.29289L18.7071 7.70711C18.8946 7.89464 19 8.149 19 8.41421V20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20V4Z"
      fill={secondaryColor}
    />
    <path d="M13 8V3H14L19 8V9H14C13.4477 9 13 8.55228 13 8Z" fill="#A1B3C4" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5 1C3.89543 1 3 1.89543 3 3V21C3 22.1046 3.89543 23 5 23H19C20.1046 23 21 22.1046 21 21V7.82843C21 7.29799 20.7893 6.78929 20.4142 6.41421L15.5858 1.58579C15.2107 1.21071 14.702 1 14.1716 1H5ZM6 3C5.44772 3 5 3.44772 5 4V20C5 20.5523 5.44772 21 6 21H18C18.5523 21 19 20.5523 19 20V8.41421C19 8.149 18.8946 7.89464 18.7071 7.70711L14.2929 3.29289C14.1054 3.10536 13.851 3 13.5858 3H6Z"
      fill={primaryColor}
    />
  </svg>
);
