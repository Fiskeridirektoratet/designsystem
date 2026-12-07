import type { BaseIconProps } from "../types";

export const ExternalLink = <T extends string>({
  primaryColor,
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
    role="graphics-symbol"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={ariaLabel || "Ikon med pil for ekstern lenke"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8.70764 11.0497C8.47647 11.0169 8.24021 11 8 11C5.23858 11 3 13.2386 3 16C3 18.7614 5.23858 21 8 21C10.7614 21 13 18.7614 13 16C13 15.7598 12.9831 15.5235 12.9503 15.2923L10.1299 18.1127C9.58632 18.6607 8.83279 19 8 19C6.34315 19 5 17.6569 5 16C5 15.1716 5.33579 14.4216 5.87868 13.8787L8.70764 11.0497Z"
      fill="#12AEB4"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13 4C12.4477 4 12 4.44772 12 5C12 5.55228 12.4477 6 13 6H16.5858L7.29289 15.2929C6.90237 15.6834 6.90237 16.3166 7.29289 16.7071C7.68342 17.0976 8.31658 17.0976 8.70711 16.7071L18 7.41424V11C18 11.5523 18.4477 12 19 12C19.5523 12 20 11.5523 20 11V4H13Z"
      fill={primaryColor}
    />
  </svg>
);

export const ExternalLinkSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    role="graphics-symbol"
    aria-label={ariaLabel || "Ikon med pil for ekstern lenke"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M6.28078 6.53727C6.10739 6.51271 5.93018 6.5 5.75 6.5C3.67893 6.5 2 8.17893 2 10.25C2 12.3211 3.67893 14 5.75 14C7.82107 14 9.5 12.3211 9.5 10.25C9.5 10.0698 9.4873 9.89265 9.46273 9.71928L7.34104 11.841C6.93387 12.2482 6.37134 12.5 5.75 12.5C4.50736 12.5 3.5 11.4926 3.5 10.25C3.5 9.62489 3.75492 9.05931 4.16649 8.65157L6.28078 6.53727Z"
      fill="#12AEB4"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.75004 2C8.33583 2 8.00004 2.33579 8.00004 2.75C8.00004 3.16421 8.33583 3.5 8.75004 3.5H11.4395L5.21979 9.71967C4.9269 10.0126 4.9269 10.4874 5.21979 10.7803C5.51269 11.0732 5.98756 11.0732 6.28045 10.7803L12.5 4.56074V7.25C12.5 7.66421 12.8358 8 13.25 8C13.6643 8 14 7.66421 14 7.25V2H8.75004Z"
      fill={primaryColor}
    />
  </svg>
);
