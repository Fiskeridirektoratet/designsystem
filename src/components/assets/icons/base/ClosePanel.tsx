import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const ClosePanel = <T extends string>({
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
      d="M20 6C20 5.44772 19.5523 5 19 5H17V19H19C19.5523 19 20 18.5523 20 18V6ZM15 19V5H5C4.44772 5 4 5.44772 4 6V18C4 18.5523 4.44772 19 5 19H15ZM4 3C2.89543 3 2 3.89543 2 5V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V5C22 3.89543 21.1046 3 20 3H4ZM7.70761 15.7071L7.79339 15.7929C8.18391 16.1834 8.81707 16.1834 9.2076 15.7929L12.2931 12.7075C12.6837 12.3169 12.6837 11.6838 12.2931 11.2933L9.20711 8.20713C8.81658 7.81659 8.18341 7.81659 7.79288 8.20712L7.70709 8.29291C7.31657 8.68343 7.31657 9.31658 7.70708 9.70711L9.6467 11.6468C9.84196 11.8421 9.84195 12.1587 9.64668 12.3539L7.70762 14.2929C7.31709 14.6834 7.31708 15.3166 7.70761 15.7071Z"
      fill={primaryColor}
    />
  </svg>
);
