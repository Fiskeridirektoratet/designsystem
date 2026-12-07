import type { BaseIconProps } from "../../types";

export const Settings = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for innstillinger"}
  >
    <path
      d="M5.92225 3.49793C6.27983 2.88029 6.93943 2.5 7.65311 2.5H16.3469C17.0606 2.5 17.7202 2.88029 18.0777 3.49793L22.4199 10.9979C22.7787 11.6178 22.7787 12.3822 22.4199 13.0021L18.0777 20.5021C17.7202 21.1197 17.0606 21.5 16.3469 21.5H7.6531C6.93943 21.5 6.27983 21.1197 5.92225 20.5021L1.58015 13.0021C1.22128 12.3822 1.22128 11.6178 1.58015 10.9979L5.92225 3.49793Z"
      fill={primaryColor}
    />
    <circle cx="12" cy="12" r="5" fill="#E5E5E5" />
  </svg>
);

export const SettingsSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for innstillinger"}
  >
    <path
      d="M4.04446 2.16565C4.22325 1.85683 4.55305 1.66669 4.90988 1.66669H11.0901C11.4469 1.66669 11.7767 1.85683 11.9555 2.16565L15.0433 7.49898C15.2227 7.80891 15.2227 8.19113 15.0433 8.50106L11.9555 13.8344C11.7767 14.1432 11.4469 14.3334 11.0901 14.3334H4.90988C4.55305 14.3334 4.22325 14.1432 4.04446 13.8344L0.956738 8.50106C0.777307 8.19113 0.777306 7.80891 0.956738 7.49898L4.04446 2.16565Z"
      fill={primaryColor}
    />
    <circle cx="8" cy="8" r="3" fill="#E5E5E5" />
  </svg>
);
