import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const OpenPanel = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={ariaLabel}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20 6C20 5.44772 19.5523 5 19 5H9V19H19C19.5523 19 20 18.5523 20 18V6ZM7 19V5H5C4.44772 5 4 5.44772 4 6V18C4 18.5523 4.44772 19 5 19H7ZM4 3C2.89543 3 2 3.89543 2 5V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V5C22 3.89543 21.1046 3 20 3H4ZM16.2928 15.7071L16.207 15.7929C15.8165 16.1834 15.1833 16.1834 14.7928 15.7929L11.7072 12.7075C11.3167 12.3169 11.3167 11.6838 11.7072 11.2933L14.7933 8.20713C15.1838 7.81659 15.817 7.81659 16.2075 8.20712L16.2933 8.29291C16.6838 8.68343 16.6838 9.31658 16.2933 9.70711L14.3537 11.6468C14.1584 11.8421 14.1584 12.1587 14.3537 12.3539L16.2927 14.2929C16.6833 14.6834 16.6833 15.3166 16.2928 15.7071Z"
      fill={primaryColor}
    />
  </svg>
);
