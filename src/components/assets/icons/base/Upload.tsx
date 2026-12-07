import type { BaseIconProps } from "../types";

export const Upload = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for opplasting"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M19 17C20.6569 17 22 15.6569 22 14C22 12.3431 20.6569 11 19 11L18.9294 11.002C18.445 7.60873 15.5272 5 12 5C8.13401 5 5 8.13401 5 12C5 12.3567 5.02668 12.6901 5.07815 13.0016L4 13C2.89543 13 2 13.8954 2 15C2 16.1046 2.89543 17 4 17H9V19H4C1.79086 19 0 17.2091 0 15C0 13.1206 1.29616 11.5439 3.04332 11.1151C3.48735 6.56001 7.32793 3 12 3C16.0126 3 19.4119 5.62596 20.5731 9.25314C22.5637 9.91156 24 11.788 24 14C24 16.7614 21.7614 19 19 19H15V17H19Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13 12V22L12 23L11 22V12H13Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.7929 14.7929C15.1834 15.1834 15.8166 15.1834 16.2071 14.7929L16.2929 14.7071C16.6834 14.3166 16.6834 13.6834 16.2929 13.2929L12 9L7.70711 13.2929C7.31658 13.6834 7.31658 14.3166 7.70711 14.7071L7.79289 14.7929C8.18342 15.1834 8.81658 15.1834 9.20711 14.7929L12 12L14.7929 14.7929Z"
      fill={primaryColor}
    />
  </svg>
);
