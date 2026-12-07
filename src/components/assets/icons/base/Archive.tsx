import type { BaseIconProps } from "../types";

export const ArchiveSmall = <T extends string>({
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
    aria-label={ariaLabel || "Arkiv"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 2C1.67157 2 1 2.67157 1 3.5V5C1 5.65311 1.4174 6.20873 2 6.41465V12.5C2 13.3284 2.67157 14 3.5 14H12.5C13.3284 14 14 13.3284 14 12.5V6.41465C14.5826 6.20873 15 5.65311 15 5V3.5C15 2.67157 14.3284 2 13.5 2H2.5ZM12.75 5H3.25C2.83579 5 2.5 4.66421 2.5 4.25C2.5 3.83579 2.83579 3.5 3.25 3.5H12.75C13.1642 3.5 13.5 3.83579 13.5 4.25C13.5 4.66421 13.1642 5 12.75 5ZM3.5 11.75V6.5H12.5V11.75C12.5 12.1642 12.1642 12.5 11.75 12.5H4.25C3.83579 12.5 3.5 12.1642 3.5 11.75ZM6 8C5.58579 8 5.25 8.33579 5.25 8.75C5.25 9.16421 5.58579 9.5 6 9.5H10C10.4142 9.5 10.75 9.16421 10.75 8.75C10.75 8.33579 10.4142 8 10 8H6Z"
      fill={primaryColor}
    />
  </svg>
);
