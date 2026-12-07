import type { BaseIconProps } from "../types";

export const Sort = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en liste som sorteres"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M20.2931 15.3964C20.6837 15.0059 21.3168 15.0059 21.7074 15.3964C22.0979 15.787 22.0979 16.4201 21.7074 16.8107L18.8841 19.6339C18.396 20.122 17.6045 20.122 17.1164 19.6339L14.2931 16.8107C13.9026 16.4201 13.9026 15.787 14.2931 15.3964C14.6837 15.0059 15.3168 15.0059 15.7074 15.3964L17.0002 16.6893V5.10352C17.0002 4.55123 17.448 4.10352 18.0002 4.10352C18.5525 4.10352 19.0002 4.55123 19.0002 5.10352V16.6893L20.2931 15.3964Z"
      fill={primaryColor}
    />
    <rect x="3" y="16" width="8" height="2" rx="1" fill={primaryColor} />
    <rect x="3" y="11" width="8" height="2" rx="1" fill={primaryColor} />
    <rect x="3" y="6" width="8" height="2" rx="1" fill={primaryColor} />
  </svg>
);

export const SortSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en liste som sorteres"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M9.21967 11.0925C8.92678 10.7996 8.92678 10.3247 9.21967 10.0318C9.51256 9.73891 9.98744 9.73891 10.2803 10.0318L11.25 11.0015V3.31213C11.25 2.89792 11.5858 2.56213 12 2.56213C12.4142 2.56213 12.75 2.89792 12.75 3.31213V11.0015L13.7197 10.0318C14.0126 9.73891 14.4874 9.73891 14.7803 10.0318C15.0732 10.3247 15.0732 10.7996 14.7803 11.0925L12.6364 13.2364C12.2849 13.5879 11.7151 13.5879 11.3636 13.2364L9.21967 11.0925Z"
      fill={primaryColor}
    />
    <rect x="1" y="10.5" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="1" y="7.25" width="6" height="1.5" rx="0.75" fill={primaryColor} />
    <rect x="1" y="4" width="6" height="1.5" rx="0.75" fill={primaryColor} />
  </svg>
);
