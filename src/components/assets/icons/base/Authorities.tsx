import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Authorities = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med mappe og person"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M22 8C22 8.55228 21.5523 9 21 9H7C6.44772 9 6 8.55228 6 8C6 7.44772 6.44772 7 7 7H11.8698C11.9812 7 12.0369 6.86536 11.9582 6.78661L10.6109 5.43934C10.3296 5.15803 9.94808 5 9.55025 5H5C4.44772 5 4 5.44771 4 6V18C4 18.5523 4.44772 19 5 19H10C10.5523 19 11 19.4477 11 20C11 20.5523 10.5523 21 10 21H4C2.89543 21 2 20.1046 2 19V5C2 3.89543 2.89543 3 4 3H10.1716C10.702 3 11.2106 3.21057 11.5856 3.58564L14.5607 6.56066C14.842 6.84196 15.2235 7 15.6213 7H21C21.5523 7 22 7.44772 22 8Z"
      fill={primaryColor}
    />
    <path
      d="M19.9375 13.625C19.9375 15.5 18.625 16.25 17.5 16.25C16.375 16.25 15.0625 15.5 15.0625 13.625C15.0625 12.1747 16 11 17.5 11C19 11 19.9375 12.1747 19.9375 13.625Z"
      fill={primaryColor}
    />
    <path
      d="M13 21C13 19.67 14.5 17.875 17.5 17.875C20.5 17.875 22 19.67 22 21V21.25C22 21.6642 21.6642 22 21.25 22H13.75C13.3358 22 13 21.6642 13 21.25V21Z"
      fill={primaryColor}
    />
  </svg>
);

export const AuthoritiesSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med mappe og person"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M7.93934 2.43934C7.65803 2.15803 7.2765 2 6.87868 2H2.5C1.67157 2 1 2.67157 1 3.5V12.5C1 13.3284 1.67157 14 2.5 14H6.75C7.16421 14 7.5 13.6642 7.5 13.25C7.5 12.8358 7.16421 12.5 6.75 12.5H3.25C2.83579 12.5 2.5 12.1642 2.5 11.75V4.25C2.5 3.83579 2.83579 3.5 3.25 3.5H6.46447C6.72968 3.5 6.98404 3.60536 7.17157 3.79289L7.87868 4.5H4.75C4.33579 4.5 4 4.83579 4 5.25C4 5.66421 4.33579 6 4.75 6H14.25C14.6642 6 15 5.66421 15 5.25C15 4.83579 14.6642 4.5 14.25 4.5H10L7.93934 2.43934Z"
      fill={primaryColor}
    />
    <path
      d="M13.625 9.25C13.625 10.5 12.75 11 12 11C11.25 11 10.375 10.5 10.375 9.25C10.375 8.28312 11 7.5 12 7.5C13 7.5 13.625 8.28312 13.625 9.25Z"
      fill={primaryColor}
    />
    <path
      d="M9 14.3333C9 13.4467 10 12.25 12 12.25C14 12.25 15 13.4467 15 14.3333V14.5C15 14.7761 14.7761 15 14.5 15H9.5C9.22386 15 9 14.7761 9 14.5V14.3333Z"
      fill={primaryColor}
    />
  </svg>
);
