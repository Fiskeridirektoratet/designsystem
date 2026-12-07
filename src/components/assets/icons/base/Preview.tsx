import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Preview = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for å eksportere"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4 4C4 2.89543 4.89543 2 6 2H13.1716C13.702 2 14.2107 2.21071 14.5858 2.58579L19.4142 7.41421C19.7893 7.78929 20 8.29799 20 8.82843V11C20 11.5523 19.5523 12 19 12C18.4477 12 18 11.5523 18 11V9.41421C18 9.149 17.8946 8.89464 17.7071 8.70711L13.2929 4.29289C13.1054 4.10536 12.851 4 12.5858 4H7C6.44772 4 6 4.44772 6 5V19C6 19.5523 6.44772 20 7 20H7.5C8.05228 20 8.5 20.4477 8.5 21C8.5 21.5523 8.05228 22 7.5 22H6C4.89543 22 4 21.1046 4 20V4Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M22 17.75C22 18.75 20 22 16 22C12 22 10 18.75 10 17.75C10 17 12 13.5 16 13.5C20 13.5 22 17 22 17.75ZM19.75 17.75C19.75 18.25 18.5 20 16 20C13.5 20 12.25 18.25 12.25 17.75C12.25 17.25 13.5 15.5 16 15.5C18.5 15.5 19.75 17.25 19.75 17.75ZM16 19C16.6904 19 17.25 18.4404 17.25 17.75C17.25 17.0596 16.6904 16.5 16 16.5C15.3096 16.5 14.75 17.0596 14.75 17.75C14.75 18.4404 15.3096 19 16 19Z"
      fill={primaryColor}
    />
  </svg>
);

export const PreviewSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for å eksportere"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2.5 2.5C2.5 1.67157 3.17157 1 4 1H8.37868C8.7765 1 9.15804 1.15804 9.43934 1.43934L13.0607 5.06066C13.342 5.34197 13.5 5.7235 13.5 6.12132V7.25C13.5 7.66421 13.1642 8 12.75 8C12.3358 8 12 7.66421 12 7.25V6L8.5 2.5H4.75C4.33579 2.5 4 2.83579 4 3.25V12.75C4 13.1642 4.33579 13.5 4.75 13.5H5.25C5.66421 13.5 6 13.8358 6 14.25C6 14.6642 5.66421 15 5.25 15H4C3.17157 15 2.5 14.3284 2.5 13.5V2.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 12C15 12.5 13.5 15 11 15C8.5 15 7 12.5 7 12C7 11.5 8.5 9 11 9C13.5 9 15 11.5 15 12ZM13.375 12C13.375 12.2539 12.3807 13.5 11 13.5C9.61929 13.5 8.625 12.25 8.625 12C8.625 11.75 9.61929 10.5 11 10.5C12.3807 10.5 13.375 11.7461 13.375 12ZM11 12.75C11.4142 12.75 11.75 12.4142 11.75 12C11.75 11.5858 11.4142 11.25 11 11.25C10.5858 11.25 10.25 11.5858 10.25 12C10.25 12.4142 10.5858 12.75 11 12.75Z"
      fill={primaryColor}
    />
  </svg>
);
