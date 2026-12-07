import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Phone = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med telefonrør"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4.00012 7.00019C5.10358 12.1498 12 19.0001 17.0001 20.0002C19.3226 20 19.847 18.2019 19.9655 16.9259C20.018 16.3601 19.6791 15.8397 19.1708 15.5855L16.9821 14.4912C16.3705 14.1854 15.645 14.2132 15.0587 14.565L14.0626 15.1627C13.7211 15.3676 13.2907 15.3505 12.9724 15.111C12.375 14.6616 11.4005 13.9006 10.75 13.25C10.0996 12.5995 9.33866 11.6252 8.88929 11.0279C8.64983 10.7096 8.6327 10.2792 8.83763 9.93767L9.43526 8.94162C9.78707 8.35526 9.81493 7.62981 9.50913 7.0182L8.41463 4.82919C8.16058 4.32111 7.64035 3.98217 7.07472 4.0346C5.79855 4.15288 4.00003 4.67725 4.00012 7.00019Z"
      fill={primaryColor}
    />
  </svg>
);

export const PhoneSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med telefonrør"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2.00012 4.25018C2.82771 8.11242 8.00005 13.2502 11.7501 14.0002C13.5442 14.0001 13.9077 12.4103 13.9814 11.386C14.0097 10.9918 13.7927 10.6256 13.4538 10.4222L12.2582 9.7049C11.7904 9.4242 11.207 9.41967 10.7348 9.69308L9.54371 10.3828C9.28885 10.5304 8.97119 10.5152 8.7358 10.3382C8.28835 10.0018 7.5528 9.42784 7.06253 8.93754C6.57232 8.44731 5.99845 7.71183 5.66207 7.26444C5.48512 7.02908 5.46989 6.71147 5.61741 6.45662L6.30709 5.26515C6.58039 4.79301 6.57581 4.2097 6.29511 3.74191L5.57765 2.54623C5.37437 2.20745 5.00836 1.99052 4.61429 2.01881C3.58991 2.09235 2.00005 2.45578 2.00012 4.25018Z"
      fill={primaryColor}
    />
  </svg>
);
