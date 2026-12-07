import type { BaseIconProps } from "../types";

export const ArrowRight = <T extends string>({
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
    aria-label={ariaLabel || "Pil til høyre"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M14.7071 4.70711C14.3166 4.31658 13.6834 4.31658 13.2929 4.70711L13.2071 4.79289C12.8166 5.18342 12.8166 5.81658 13.2071 6.20711L18 11H3L2 12L3 13H18L13.2071 17.7929C12.8166 18.1834 12.8166 18.8166 13.2071 19.2071L13.2929 19.2929C13.6834 19.6834 14.3166 19.6834 14.7071 19.2929L22 12L14.7071 4.70711Z"
      fill={primaryColor}
    />
  </svg>
);

export const ArrowRightSmall = <T extends string>({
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
    aria-label={ariaLabel || "Pil til høyre"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M9.625 2.625C9.27982 2.27982 8.72018 2.27982 8.375 2.625C8.02982 2.97018 8.02982 3.52982 8.375 3.875L11.62 7.12H1.87L1 8L1.87 8.88H11.62L8.375 12.125C8.02982 12.4702 8.02982 13.0298 8.375 13.375C8.72018 13.7202 9.27982 13.7202 9.625 13.375L15 8L9.625 2.625Z"
      fill={primaryColor}
    />
  </svg>
);
