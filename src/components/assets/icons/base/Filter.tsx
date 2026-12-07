import type { BaseIconProps } from "../types";

export const Filter = <T extends string>({
  primaryColor,
  secondaryColor,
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
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av trakt"}
    aria-hidden={ariaHidden}
  >
    <ellipse cx="12" cy="6" rx="8" ry="3" fill={secondaryColor} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C17.5228 2 22 3.67893 22 5.75C22 6.00743 21.9308 6.2588 21.7991 6.50163C20.9333 8.16667 18.8333 10.5 15.5 13.5C14.5667 14.4333 14.0689 15.5119 14.0067 16.7356L14 17V21C14 21.5 14 22 13 22C12.0417 22 10.1649 21.5408 10.0102 20.6224L10 20.5V17C10 15.6667 9.5 14.5 8.5 13.5C5.28571 10.6071 3.21824 8.33418 2.29758 6.68112L2.2 6.5C2.06898 6.25811 2 6.00707 2 5.75C2 3.67893 6.47715 2 12 2ZM12 3.5C8.13401 3.5 5 4.50736 5 5.75C5 6.99264 8.13401 8 12 8C15.866 8 19 6.99264 19 5.75C19 4.50736 15.866 3.5 12 3.5Z"
      fill={primaryColor}
    />
  </svg>
);

export const FilterSmall = <T extends string>({
  primaryColor,
  secondaryColor,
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
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av trakt"}
    aria-hidden={ariaHidden}
  >
    <ellipse cx="8" cy="4" rx="5.33333" ry="2" fill={secondaryColor} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 1C12.0002 1 14.6667 2.4526 14.6667 3.83331C14.6667 4.00493 14.6206 4.17251 14.5327 4.3344C13.9556 5.44442 12.5556 6.99998 10.3333 8.99998C9.71111 9.6222 9.37926 10.3412 9.33778 11.157L9.33333 11.3333V14C9.33333 14.3333 9.33333 14.6666 8.66667 14.6666C8.02778 14.6666 6.77662 14.3605 6.67347 13.7482L6.66667 13.6666V11.3333C6.66667 10.4444 6.33333 9.66665 5.66667 8.99998C3.52381 7.07141 2.14549 5.5561 1.53172 4.45406L1.46667 4.33331C1.37932 4.17205 1.33333 4.0047 1.33333 3.83331C1.33333 2.4526 3.99984 1 8 1ZM8 2.5C5.42267 2.5 3.33333 3.17157 3.33333 4C3.33333 4.82843 5.42267 5.5 8 5.5C10.5773 5.5 12.6667 4.82843 12.6667 4C12.6667 3.17157 10.5773 2.5 8 2.5Z"
      fill={primaryColor}
    />
  </svg>
);
