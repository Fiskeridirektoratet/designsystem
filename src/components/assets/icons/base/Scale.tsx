import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Scale = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en vekt"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.4037 10.8628C17.3352 10.3683 16.9124 10 16.4131 10H7.58693C7.08765 10 6.66486 10.3683 6.59638 10.8628L5.48869 18.8628C5.40547 19.4639 5.87243 20 6.47924 20L17.5208 20C18.1276 20 18.5946 19.4639 18.5113 18.8628L17.4037 10.8628ZM6.71586 8C5.72871 8 4.88921 8.72022 4.73911 9.69589L3.3545 19.6959C3.16811 20.9074 4.10547 22 5.33124 22H18.6688C19.8946 22 20.8319 20.9074 20.6455 19.6959L19.2609 9.69589C19.1108 8.72022 18.2713 8 17.2842 8H6.71586Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 8C13.1046 8 14 7.10457 14 6C14 4.89543 13.1046 4 12 4C10.8954 4 10 4.89543 10 6C10 7.10457 10.8954 8 12 8ZM12 10C14.2091 10 16 8.20914 16 6C16 3.79086 14.2091 2 12 2C9.79086 2 8 3.79086 8 6C8 8.20914 9.79086 10 12 10Z"
      fill={primaryColor}
    />
  </svg>
);

export const ScaleSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en vekt"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.8035 7C4.44574 7 4.13779 7.25268 4.06793 7.60355L3.01297 12.9024C2.95139 13.2116 3.18799 13.5 3.50334 13.5L12.4968 13.5C12.8122 13.5 13.0488 13.2116 12.9872 12.9024L11.9322 7.60355C11.8624 7.25268 11.5544 7 11.1967 7L4.8035 7ZM1.43385 13.1564L2.72797 6.65644C2.8874 5.97887 3.49202 5.5 4.1881 5.5H11.8121C12.5081 5.5 13.1128 5.97887 13.2722 6.65644L14.5663 13.1564C14.7878 14.098 14.0734 15 13.1062 15H2.89398C1.92671 15 1.21231 14.098 1.43385 13.1564Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 5.5C8.82843 5.5 9.5 4.82843 9.5 4C9.5 3.17157 8.82843 2.5 8 2.5C7.17157 2.5 6.5 3.17157 6.5 4C6.5 4.82843 7.17157 5.5 8 5.5ZM8 7C9.65685 7 11 5.65685 11 4C11 2.34315 9.65685 1 8 1C6.34315 1 5 2.34315 5 4C5 5.65685 6.34315 7 8 7Z"
      fill={primaryColor}
    />
  </svg>
);
