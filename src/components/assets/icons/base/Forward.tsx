import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Forward = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å logge ut"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M18.5858 9.50284L8 9.50284L8 9.5C4.68629 9.5 2 12.1863 2 15.5V17C2 17.5523 2.44772 18 3 18C3.55228 18 4 17.5523 4 17V15.5C4 13.3417 5.70934 11.5827 7.84808 11.5028L18.5859 11.5028L15.79 14.2929C15.3995 14.6834 15.3995 15.3224 15.79 15.7129C16.1805 16.1034 16.8195 16.1034 17.21 15.7129L21.7071 11.2099C22.0976 10.8194 22.0976 10.1863 21.7071 9.79574L17.21 5.29291C16.8195 4.90238 16.1805 4.90239 15.79 5.29291C15.3995 5.68343 15.3995 6.32238 15.79 6.71291L18.5858 9.50284Z"
      fill={primaryColor}
    />
  </svg>
);

export const ForwardSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å logge ut"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.4394 5.74965L6 5.74964L5.99951 5.75001C3.7906 5.75028 2 7.54104 2 9.75001V10.75C2 11.1642 2.33579 11.5 2.75 11.5C3.16421 11.5 3.5 11.1642 3.5 10.75V9.75001C3.5 8.3693 4.61929 7.25001 6 7.25001V7.24965H12.4394L10.97 8.71967C10.6771 9.01257 10.6771 9.48678 10.97 9.77967C11.2629 10.0726 11.7371 10.0726 12.03 9.77967L14.7803 7.02997C15.0732 6.73707 15.0732 6.26221 14.7803 5.96932L12.03 3.21967C11.7371 2.92677 11.2629 2.92678 10.97 3.21967C10.6771 3.51256 10.6771 3.98677 10.97 4.27967L12.4394 5.74965Z"
      fill={primaryColor}
    />
  </svg>
);
