import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const LogOut = <T extends string>({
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
    role="img"
    aria-label={ariaLabel || "Ikon for å logge ut"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.99748 4C6.44519 4 6 3.55229 6 3C6 2.44772 6.44772 2 7 2H18C19.1046 2 20 2.89543 20 4V20C20 21.1046 19.1046 22 18 22H7C6.44772 22 6 21.5523 6 21C6 20.4477 6.4452 20 6.99748 20C9.12862 20 14.1623 20 17 20C17.5523 20 18 19.5523 18 19V5C18 4.44772 17.5523 4 17 4C14.1623 4 9.12862 4 6.99748 4Z"
      fill={primaryColor}
    />
    <path
      d="M9.20707 9.20711C9.59759 8.81658 9.59759 8.18342 9.20707 7.79289C8.81655 7.40237 8.18338 7.40237 7.79286 7.79289L4.46963 11.1161C3.98148 11.6043 3.98148 12.3957 4.46963 12.8839L7.79286 16.2071C8.18338 16.5976 8.81655 16.5976 9.20707 16.2071C9.59759 15.8166 9.59759 15.1834 9.20707 14.7929L7.41418 13H15C15.5523 13 16 12.5523 16 12C16 11.4477 15.5523 11 15 11H7.41418L9.20707 9.20711Z"
      fill={primaryColor}
    />
  </svg>
);

export const LogOutSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon for å logge ut"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M4.24815 2.5C3.83394 2.5 3.50005 2.16423 3.50004 1.75002C3.50002 1.3358 3.83581 1 4.25004 1H12.5001C13.3285 1 14.0001 1.67157 14.0001 2.5V13.5C14.0001 14.3284 13.3285 15 12.5001 15H4.25003C3.8358 15 3.50001 14.6642 3.50003 14.25C3.50004 13.8358 3.83394 13.5 4.24814 13.5C5.84648 13.5 9.62181 13.5 11.7501 13.5C12.1643 13.5 12.5001 13.1642 12.5001 12.75V3.25C12.5001 2.83579 12.1643 2.5 11.7501 2.5C9.62181 2.5 5.84649 2.5 4.24815 2.5Z"
      fill={primaryColor}
    />
    <path
      d="M6.03031 5.78033C6.3232 5.48744 6.3232 5.01256 6.03031 4.71967C5.73741 4.42678 5.26254 4.42678 4.96965 4.71967L2.3045 7.38482C1.96474 7.72457 1.96474 8.27543 2.3045 8.61518L4.96965 11.2803C5.26254 11.5732 5.73741 11.5732 6.03031 11.2803C6.3232 10.9874 6.3232 10.5126 6.03031 10.2197L4.56064 8.75H10.25C10.6642 8.75 11 8.41421 11 8C11 7.58579 10.6642 7.25 10.25 7.25H4.56064L6.03031 5.78033Z"
      fill={primaryColor}
    />
  </svg>
);
