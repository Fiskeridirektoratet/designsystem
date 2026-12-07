import type { BaseIconProps } from "../types";

export const Eco = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label={ariaLabel || "Ikon med bilde av løv"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M3 21C4 20.5 6.03622 18.5493 7.5 16.5C10 13 11.5 10.5 17 7"
      stroke={primaryColor || "#14406B"}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M6.27055 18.1613C5.23405 14.9681 5.05976 11.3842 6.8145 8.55588C8.61614 5.65199 12.6704 3.20433 20.94 3.01211C20.8189 5.15278 20.6683 7.36463 20.3053 9.44965C19.9259 11.6285 19.3257 13.5955 18.3402 15.1514C17.3706 16.682 16.0213 17.8287 14.0711 18.3961C12.1876 18.9442 9.66474 18.9742 6.27055 18.1613Z"
      stroke={primaryColor || "#14406B"}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const EcoSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    aria-label={ariaLabel || "Ikon med bilde av løv"}
    width="16"
    height="16"
    role="img"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden={ariaHidden}
  >
    <path
      d="M1.75 14.25C2.47232 13.8888 3.36363 12.9205 4.5 11.5C6.5 9 7.27724 7.27812 11.25 4.75"
      stroke={primaryColor || "#14406B"}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M4.0898 11.8798C3.4695 9.82798 3.27314 7.47133 4.37237 5.58655C5.51374 3.62951 8.22741 1.89976 14.2077 1.75919C14.1213 3.34451 14.0234 4.94012 13.767 6.41341C13.5097 7.89233 13.1023 9.18593 12.4347 10.1842C11.7822 11.16 10.8672 11.8764 9.51881 12.2035C8.21534 12.5197 6.46024 12.4825 4.0898 11.8798Z"
      stroke={primaryColor || "#14406B"}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
