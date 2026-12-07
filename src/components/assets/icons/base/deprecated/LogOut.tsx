import type { BaseIconProps } from "../../types";

export const LogOut = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å logge ut"}
  >
    <path
      d="M18.9189 0H4C2.89543 0 2 0.89543 2 2V22C2 23.1046 2.89543 24 4 24H19.5C20.0465 24 20.1968 23.2487 19.6923 23.0385L10.6154 19.2564C10.2427 19.1011 10 18.737 10 18.3333V4.72076C10 4.29033 10.2754 3.90819 10.6838 3.77208L19.077 0.974342C19.6151 0.794976 19.4861 0 18.9189 0Z"
      fill={primaryColor}
    />
    <rect x="12" y="10.5" width="3" height="2" rx="1" fill={primaryColor} />
  </svg>
);
