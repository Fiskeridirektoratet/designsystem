import type { BaseIconProps } from "../types";

export const Show = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et øye"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 4C18.6274 4 24 11 24 12C24 13 18.6274 20 12 20C5.37258 20 0 13 0 12C0 11 5.37258 4 12 4ZM12 6C6.47715 6 2 12 2 12C2 12 6.47715 18 12 18C17.5228 18 22 12 22 12C22 12 17.5228 6 12 6Z"
      fill={primaryColor}
    />
    <path
      d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
      fill={primaryColor}
    />
    <path
      d="M14 12C15.1046 12 16 11.1046 16 10C16 8.89543 15.1046 8 14 8C12.8954 8 12 8.89543 12 10C12 11.1046 12.8954 12 14 12Z"
      fill={secondaryColor}
    />
  </svg>
);
