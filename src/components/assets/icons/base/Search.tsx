import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Search = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et forstørrelsesglass"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.3199 14.9056C17.3729 13.551 18 11.8487 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C11.8487 18 13.551 17.3729 14.9056 16.3199L15.8268 17.241C15.7377 17.5746 15.824 17.9454 16.0858 18.2071L19.2929 21.4142C19.6834 21.8047 20.3166 21.8047 20.7071 21.4142L21.4142 20.7071C21.8047 20.3166 21.8047 19.6834 21.4142 19.2929L18.2071 16.0858C17.9454 15.824 17.5746 15.7377 17.241 15.8268L16.3199 14.9056ZM10 16C13.3137 16 16 13.3137 16 10C16 6.68629 13.3137 4 10 4C6.68629 4 4 6.68629 4 10C4 13.3137 6.68629 16 10 16Z"
      fill={primaryColor}
    />
  </svg>
);

export const SearchSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et forstørrelsesglass"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.5 10.5C8.70914 10.5 10.5 8.70914 10.5 6.5C10.5 4.29086 8.70914 2.5 6.5 2.5C4.29086 2.5 2.5 4.29086 2.5 6.5C2.5 8.70914 4.29086 10.5 6.5 10.5ZM6.5 12C7.74835 12 8.89957 11.5841 9.82264 10.8833L10.6803 11.741C10.5912 12.0746 10.6775 12.4454 10.9393 12.7071L12.7928 14.5607C13.1834 14.9512 13.8165 14.9512 14.2071 14.5607L14.5606 14.2071C14.9511 13.8166 14.9511 13.1834 14.5606 12.7929L12.7071 10.9393C12.4453 10.6776 12.0746 10.5913 11.741 10.6804L10.8833 9.82264C11.5841 8.89957 12 7.74835 12 6.5C12 3.46243 9.53757 1 6.5 1C3.46243 1 1 3.46243 1 6.5C1 9.53757 3.46243 12 6.5 12Z"
      fill={primaryColor}
    />
  </svg>
);
