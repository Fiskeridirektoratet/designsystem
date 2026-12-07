import type { BaseIconProps } from "../types";

export const Home = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et hus"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M12.6403 1.53355C12.2697 1.22449 11.7306 1.22449 11.36 1.53355L2.12224 9.23183C1.40349 9.83059 1.82683 11.0001 2.76238 11.0001H4.00017L4.924 21.0831C4.96697 21.6014 5.40007 22.0001 5.92009 22.0001H8.00017C8.55242 22.0001 9.00017 21.5523 9.00017 21.0001V16.0001C9.00017 14.3432 10.3434 13.0001 12.0002 13.0001C13.6569 13.0001 15.0002 14.3432 15.0002 16.0001V21.0001C15.0002 21.5523 15.4479 22.0001 16.0002 22.0001H18.0802C18.6003 22.0001 19.0334 21.6014 19.0763 21.0831L20.0002 11.0001H21.238C22.1735 11.0001 22.5968 9.83059 21.8781 9.23183L12.6403 1.53355Z"
      fill={primaryColor}
    />
  </svg>
);

export const HomeSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et hus"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M8.42671 1.02232C8.17964 0.816289 7.82026 0.816289 7.57319 1.02232L1.41466 6.15452C0.935497 6.55369 1.21772 7.33333 1.84142 7.33333H2.66662L3.2825 14.722C3.31115 15.0676 3.59989 15.3333 3.94657 15.3333H5.33328C5.70145 15.3333 5.99995 15.0349 5.99995 14.6667V10.6667C5.99995 9.56209 6.89546 8.66666 7.99995 8.66666C9.10444 8.66666 9.99995 9.56209 9.99995 10.6667V14.6667C9.99995 15.0349 10.2985 15.3333 10.6666 15.3333H12.0533C12.4 15.3333 12.6888 15.0676 12.7174 14.722L13.3333 7.33333H14.1585C14.7822 7.33333 15.0644 6.55369 14.5852 6.15452L8.42671 1.02232Z"
      fill={primaryColor}
    />
  </svg>
);
