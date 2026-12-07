import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Circumstance = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for omstendigheter"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12ZM12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V20C22 21.1046 21.1046 22 20 22H12Z"
      fill={primaryColor}
    />
    <path
      d="M12 8.5C12 8.22386 11.775 7.99672 11.501 8.03082C9.52736 8.27643 8 9.95985 8 12C8 14.2091 9.79086 16 12 16C14.0402 16 15.7236 14.4726 15.9692 12.499C16.0033 12.225 15.7761 12 15.5 12H14C12.8954 12 12 11.1046 12 10V8.5Z"
      fill={primaryColor}
    />
  </svg>
);

export const CircumstanceSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for omstendigheter"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.5 8C13.5 11.0376 11.0376 13.5 8 13.5C4.96243 13.5 2.5 11.0376 2.5 8C2.5 4.96243 4.96243 2.5 8 2.5C11.0376 2.5 13.5 4.96243 13.5 8ZM8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8V13.5C15 14.3284 14.3284 15 13.5 15H8Z"
      fill={primaryColor}
    />
    <path
      d="M8 5.75C8 5.61193 7.88775 5.49869 7.75035 5.51231C6.48685 5.63758 5.5 6.70354 5.5 8C5.5 9.38071 6.61929 10.5 8 10.5C9.29646 10.5 10.3624 9.51315 10.4877 8.24965C10.5013 8.11225 10.3881 8 10.25 8H9.5C8.67157 8 8 7.32843 8 6.5V5.75Z"
      fill={primaryColor}
    />
  </svg>
);
