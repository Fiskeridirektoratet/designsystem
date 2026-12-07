import type { BaseIconProps } from "../types";

export const Task = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for oppgave"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M14.3578 2.14489C15.0414 3.01253 15.8954 4 17 4H19C20.1046 4 21 4.89543 21 6V22C21 23.1046 20.1046 24 19 24H5C3.89543 24 3 23.1046 3 22V6C3 4.89543 3.89543 4 5 4H7C8.10457 4 8.95859 3.01253 9.64218 2.14489C10.1915 1.44766 11.0435 1 12 1C12.9565 1 13.8085 1.44766 14.3578 2.14489Z"
      fill={primaryColor}
    />
    <rect x="5" y="6" width="14" height="16" rx="1" fill={secondaryColor} />
    <rect x="7" y="9.25" width="9" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="7" y="13.25" width="10" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="7" y="17.25" width="6" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);

export const TaskSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for oppgave"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M9.75553 1.70772C10.0207 2.19216 10.4477 2.66669 11 2.66669H12.6667C13.403 2.66669 14 3.26364 14 4.00002V14.6667C14 15.4031 13.403 16 12.6667 16H3.33333C2.59695 16 2 15.4031 2 14.6667V4.00002C2 3.26364 2.59695 2.66669 3.33333 2.66669H5C5.55228 2.66669 5.97928 2.19216 6.24447 1.70772C6.58407 1.08736 7.24291 0.666687 8 0.666687C8.75709 0.666687 9.41594 1.08736 9.75553 1.70772Z"
      fill={primaryColor}
    />
    <path
      d="M3.49984 5C3.49984 4.72386 3.72369 4.5 3.99984 4.5H11.9998C12.276 4.5 12.4998 4.72386 12.4998 5V14C12.4998 14.2761 12.276 14.5 11.9998 14.5H3.99984C3.72369 14.5 3.49984 14.2761 3.49984 14V5Z"
      fill={secondaryColor}
    />
    <rect x="5" y="6.5" width="5.5" height="1" rx="0.5" fill={primaryColor} />
    <rect x="5" y="9" width="6" height="1" rx="0.5" fill={primaryColor} />
    <rect x="5" y="11.5" width="4" height="1" rx="0.5" fill={primaryColor} />
  </svg>
);
