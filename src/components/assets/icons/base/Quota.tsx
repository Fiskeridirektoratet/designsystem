import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Quota = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av et kakediagram"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M12 22C16.7609 22 20.7447 18.673 21.7533 14.2172C21.8929 13.6007 21.3615 13.0693 20.7325 13.1325L20.68 13.1377C20.2258 13.1834 19.8666 13.5329 19.7543 13.9754C18.8748 17.4383 15.7365 20 12 20C7.58172 20 4 16.4183 4 12C4 8.26345 6.56169 5.12522 10.0246 4.24574C10.4671 4.13337 10.8166 3.77417 10.8623 3.31998L10.8675 3.26748C10.9307 2.63848 10.3993 2.10709 9.78276 2.24667C5.32695 3.25533 2 7.23914 2 12C2 17.5228 6.47715 22 12 22Z"
      fill={primaryColor}
    />
    <path
      d="M13.9877 2.19755C13.4468 2.08846 12.9553 2.49412 12.9001 3.04317L12.0612 11.3913C12.0296 11.7059 12.2941 11.9704 12.6087 11.9388L20.9568 11.0999C21.5059 11.0447 21.9115 10.5532 21.8025 10.0123C21.0102 6.0841 17.9159 2.98977 13.9877 2.19755Z"
      fill={primaryColor}
    />
  </svg>
);

export const QuotaSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av et kakediagram"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.7913 9.70352C14.911 9.22474 14.4953 8.80875 14.0047 8.86163C13.6604 8.89872 13.3882 9.16213 13.2943 9.49539C12.6429 11.8063 10.5192 13.5 8 13.5C4.96243 13.5 2.5 11.0376 2.5 8C2.5 5.48079 4.19372 3.35717 6.50455 2.70575C6.83781 2.6118 7.10121 2.3396 7.1383 1.99535C7.19118 1.50467 6.77518 1.08904 6.2964 1.20876C3.25374 1.96957 1 4.72159 1 8C1 11.866 4.13401 15 8 15C11.2784 15 14.0305 12.7462 14.7913 9.70352ZM8.03325 7.6914C8.01616 7.85001 8.14999 7.98384 8.3086 7.96675L14.2155 7.33025C14.627 7.28591 14.9288 6.91498 14.8412 6.51051C14.2625 3.84007 12.1599 1.7375 9.48949 1.1588C9.08502 1.07115 8.71409 1.37301 8.66975 1.78448L8.03325 7.6914Z"
      fill={primaryColor}
    />
  </svg>
);
