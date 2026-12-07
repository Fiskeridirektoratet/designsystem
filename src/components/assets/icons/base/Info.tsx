import type { BaseIconProps } from "../types";

export const Info = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av bokstaven i med en sirkel rundt seg"}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12ZM2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12ZM10.6791 7.428C10.6791 8.057 11.0701 8.516 11.9541 8.516C12.8551 8.516 13.2291 8.057 13.2291 7.428V7.088C13.2291 6.459 12.8551 6 11.9541 6C11.0701 6 10.6791 6.459 10.6791 7.088V7.428ZM12.9579 17C13.3721 17 13.7079 16.6642 13.7079 16.25V16.2079C13.7079 15.817 13.391 15.5 13 15.5V10.308C13 10.0319 12.7761 9.808 12.5 9.808H11.096C10.7669 9.808 10.5 10.0748 10.5 10.404V10.5C10.5 10.7762 10.7239 11 11 11V15.5C10.5858 15.5 10.25 15.8358 10.25 16.25C10.25 16.6642 10.5858 17 11 17H12.9579Z"
      fill={primaryColor}
    />
  </svg>
);

export const InfoSmall = <T extends string>({
  primaryColor,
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
    aria-label={ariaLabel || "Ikon av bokstaven i med en sirkel rundt seg"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.5 8C2.5 11.0376 4.96243 13.5 8 13.5C11.0376 13.5 13.5 11.0376 13.5 8C13.5 4.96243 11.0376 2.5 8 2.5C4.96243 2.5 2.5 4.96243 2.5 8ZM1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8ZM7.07274 5.03855C7.07274 5.496 7.35711 5.82982 8.00002 5.82982C8.65529 5.82982 8.92729 5.496 8.92729 5.03855V4.79127C8.92729 4.33382 8.65529 4 8.00002 4C7.35711 4 7.07274 4.33382 7.07274 4.79127V5.03855ZM8.73009 12C9.03134 12 9.27554 11.7558 9.27554 11.4545V11.424C9.27554 11.1396 9.04503 10.9091 8.76068 10.9091V7.26945C8.76068 6.99331 8.53683 6.76945 8.26068 6.76945H7.37598C7.13659 6.76945 6.94253 6.96352 6.94253 7.20291V7.27274C6.94253 7.47357 7.10533 7.63636 7.30615 7.63636V10.9091C7.00491 10.9091 6.76071 11.1533 6.76071 11.4545C6.76071 11.7558 7.00492 12 7.30616 12H8.73009Z"
      fill={primaryColor}
    />
  </svg>
);
