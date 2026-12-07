import type { BaseIconProps } from "../types";

export const ChevronRight = <T extends string>({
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
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Chevron som peker til høyre"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8.70711 4.79289L8.79289 4.70711C9.18342 4.31658 9.81658 4.31658 10.2071 4.70711L16.7929 11.2929C17.1834 11.6834 17.1834 12.3166 16.7929 12.7071L10.2071 19.2929C9.81658 19.6834 9.18342 19.6834 8.79289 19.2929L8.70711 19.2071C8.31658 18.8166 8.31658 18.1834 8.70711 17.7929L14.1464 12.3536C14.3417 12.1583 14.3417 11.8417 14.1464 11.6464L8.70711 6.20711C8.31658 5.81658 8.31658 5.18342 8.70711 4.79289Z"
      fill={primaryColor}
    />
  </svg>
);

export const ChevronRightSmall = <T extends string>({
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
    role="img"
    aria-label={ariaLabel || "Chevron som peker til høyre"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.68934 3C5.39645 3.2929 5.39645 3.76777 5.68934 4.06066L9.27513 7.64646C9.47039 7.84172 9.47039 8.1583 9.27513 8.35357L5.68934 11.9394C5.39645 12.2322 5.39645 12.7071 5.68934 13C5.98223 13.2929 6.45711 13.2929 6.75 13L11.0429 8.70712C11.4334 8.3166 11.4334 7.68343 11.0429 7.29291L6.75 3C6.45711 2.70711 5.98223 2.70711 5.68934 3Z"
      fill={primaryColor}
    />
  </svg>
);
