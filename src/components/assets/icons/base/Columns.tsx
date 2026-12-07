import type { BaseIconProps } from "../types";

export const Columns = <T extends string>({
  primaryColor,
  secondaryColor,
  mode,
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
    aria-label={ariaLabel || "Ikon for kolonner"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M23 2C23.5523 2 24 2.44772 24 3V21C24 21.5523 23.5523 22 23 22H1C0.447716 22 0 21.5523 0 21L0 3C0 2.44772 0.447715 2 1 2H23Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.5 4C21.7761 4 22 4.22386 22 4.5V19.5C22 19.7761 21.7761 20 21.5 20H2.5C2.22386 20 2 19.7761 2 19.5V4.5C2 4.22386 2.22386 4 2.5 4H21.5Z"
      fill={secondaryColor}
    />
    <rect x="7.25" y="4" width="1.5" height="16" fill={mode === "light" ? "#0D8387" : "#71CED2"} />
    <rect x="15.25" y="4" width="1.5" height="16" fill={mode === "light" ? "#0D8387" : "#71CED2"} />
  </svg>
);

export const ColumnsSmall = <T extends string>({
  primaryColor,
  mode,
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
    aria-label={ariaLabel || "Ikon for kolonner"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 3.5C15 2.67157 14.3284 2 13.5 2H2.5C1.67157 2 1 2.67157 1 3.5V12.5C1 13.3284 1.67157 14 2.5 14H13.5C14.3284 14 15 13.3284 15 12.5V3.5ZM13.5 4.25C13.5 3.83579 13.1642 3.5 12.75 3.5H3.25C2.83578 3.5 2.5 3.83579 2.5 4.25V11.75C2.5 12.1642 2.83578 12.5 3.25 12.5H12.75C13.1642 12.5 13.5 12.1642 13.5 11.75V4.25Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.25 3.5H5.25V12.5H6.25V3.5ZM10.75 3.5H9.75V12.5H10.75V3.5Z"
      fill={mode === "light" ? "#0D8387" : "#71CED2"}
    />
  </svg>
);
