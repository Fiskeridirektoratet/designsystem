import type { BaseIconProps } from "../types";

export const ChevronLeft = <T extends string>({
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
    aria-label={ariaLabel || "Chevron som peker til venstre"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M15.2929 4.79289L15.2071 4.70711C14.8166 4.31658 14.1834 4.31658 13.7929 4.70711L7.20711 11.2929C6.81658 11.6834 6.81658 12.3166 7.20711 12.7071L13.7929 19.2929C14.1834 19.6834 14.8166 19.6834 15.2071 19.2929L15.2929 19.2071C15.6834 18.8166 15.6834 18.1834 15.2929 17.7929L9.85355 12.3536C9.65829 12.1583 9.65829 11.8417 9.85355 11.6464L15.2929 6.20711C15.6834 5.81658 15.6834 5.18342 15.2929 4.79289Z"
      fill={primaryColor}
    />
  </svg>
);

export const ChevronLeftSmall = <T extends string>({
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
    aria-label={ariaLabel || "Chevron som peker til venstre"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.3107 3C10.6036 3.2929 10.6036 3.76777 10.3107 4.06066L6.72487 7.64646C6.52961 7.84172 6.52961 8.1583 6.72487 8.35357L10.3107 11.9394C10.6036 12.2322 10.6036 12.7071 10.3107 13C10.0178 13.2929 9.54289 13.2929 9.25 13L4.95711 8.70712C4.56658 8.3166 4.56658 7.68343 4.95711 7.29291L9.25 3C9.54289 2.70711 10.0178 2.70711 10.3107 3Z"
      fill={primaryColor}
    />
  </svg>
);
