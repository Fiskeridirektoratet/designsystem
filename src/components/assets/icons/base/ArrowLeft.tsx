import type { BaseIconProps } from "../types";

export const ArrowLeft = <T extends string>({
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
    aria-label={ariaLabel || "Pil til venstre"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M9.29289 19.2929C9.68342 19.6834 10.3166 19.6834 10.7071 19.2929L10.7929 19.2071C11.1834 18.8166 11.1834 18.1834 10.7929 17.7929L6 13L21 13L22 12L21 11L6 11L10.7929 6.20711C11.1834 5.81658 11.1834 5.18342 10.7929 4.79289L10.7071 4.70711C10.3166 4.31658 9.68342 4.31658 9.29289 4.70711L2 12L9.29289 19.2929Z"
      fill={primaryColor}
    />
  </svg>
);

export const ArrowLeftSmall = <T extends string>({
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
    aria-label={ariaLabel || "Pil til venstre"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M6.375 13.375C6.72018 13.7202 7.27982 13.7202 7.625 13.375V13.375C7.97018 13.0298 7.97018 12.4702 7.625 12.125L4.38 8.88H14.13L15 8L14.13 7.12L4.38 7.12L7.625 3.875C7.97018 3.52982 7.97018 2.97018 7.625 2.625V2.625C7.27982 2.27982 6.72018 2.27982 6.375 2.625L1 8L6.375 13.375Z"
      fill={primaryColor}
    />
  </svg>
);
