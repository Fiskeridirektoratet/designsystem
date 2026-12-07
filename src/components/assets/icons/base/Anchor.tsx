import type { BaseIconProps } from "../types";

export const Anchor = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av anker"}
    aria-hidden={ariaHidden}
  >
    <path
      fill={primaryColor}
      d="M12 2a3 3 0 0 1 1 5.83V11h3a1 1 0 1 1 0 2h-3v6.936a7.998 7.998 0 0 0 5.112-2.778l-.539-.254L18 16l.426-.904 1.633.768 1.018.48-.596.955a10.004 10.004 0 0 1-13.238 3.498 10 10 0 0 1-3.649-3.38l-.576-.895.929-.52 1.565-.875.092-.045a1 1 0 0 1 .884 1.791l-.573.32A8 8 0 0 0 11 19.935V13H8a1 1 0 0 1 0-2h3V7.83A3.001 3.001 0 0 1 12 2m5.095 13.573a1 1 0 0 1 1.331-.477l-.852 1.808a1 1 0 0 1-.479-1.33M12 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
    />
  </svg>
);

export const AnchorSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av anker"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.74998 5.37198C9.62388 5.06311 10.25 4.22967 10.25 3.25C10.25 2.00736 9.24264 1 8 1C6.75736 1 5.75 2.00736 5.75 3.25C5.75 4.22966 6.37609 5.06308 7.24998 5.37196V7.25H5.29999C4.88577 7.25 4.54999 7.58579 4.54999 8C4.54999 8.41421 4.88577 8.75 5.29999 8.75H7.24998V13.4486C6.59852 13.3589 5.96624 13.1529 5.38404 12.8381C4.56912 12.3974 3.8787 11.7581 3.37685 10.9794C3.15247 10.6312 2.68832 10.5309 2.34015 10.7552C1.99197 10.9796 1.89162 11.4438 2.116 11.792C2.75472 12.783 3.63343 13.5967 4.6706 14.1575C5.70777 14.7183 6.86979 15.0081 8.04884 14.9998C9.22788 14.9916 10.3857 14.6857 11.415 14.1104C12.4442 13.5352 13.3115 12.7093 13.9363 11.7094C14.1558 11.3582 14.049 10.8955 13.6977 10.676C13.3464 10.4565 12.8837 10.5633 12.6642 10.9146C12.1733 11.7002 11.4919 12.3491 10.6832 12.8011C10.083 13.1365 9.42705 13.3554 8.74998 13.4486V8.75H10.8C11.2142 8.75 11.55 8.41421 11.55 8C11.55 7.58579 11.2142 7.25 10.8 7.25H8.74998V5.37198ZM8.75 3.25C8.75 3.66421 8.41421 4 8 4C7.58579 4 7.25 3.66421 7.25 3.25C7.25 2.83579 7.58579 2.5 8 2.5C8.41421 2.5 8.75 2.83579 8.75 3.25Z"
      fill={primaryColor}
    />
  </svg>
);
