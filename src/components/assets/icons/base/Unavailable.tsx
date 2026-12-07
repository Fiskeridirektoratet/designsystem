import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Unavailable = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med forbudstegn"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM20 12C20 16.4183 16.4183 20 12 20C10.1513 20 8.44902 19.3729 7.09434 18.3198L18.3198 7.09434C19.3729 8.44902 20 10.1513 20 12ZM5.68013 16.9056L16.9056 5.68013C15.5509 4.62708 13.8487 4 12 4C7.58172 4 4 7.58172 4 12C4 13.8487 4.62708 15.5509 5.68013 16.9056Z"
      fill={primaryColor}
    />
  </svg>
);

export const UnavailableSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med forbudstegn"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8ZM13.5 8C13.5 11.0376 11.0376 13.5 8 13.5C6.75166 13.5 5.60046 13.0841 4.67739 12.3833L12.3833 4.67739C13.0841 5.60046 13.5 6.75166 13.5 8ZM3.61672 11.3227L11.3227 3.61672C10.3996 2.91591 9.24837 2.5 8 2.5C4.96243 2.5 2.5 4.96243 2.5 8C2.5 9.24837 2.91591 10.3996 3.61672 11.3227Z"
      fill={primaryColor}
    />
  </svg>
);
