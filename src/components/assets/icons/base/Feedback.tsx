import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Feedback = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for tilbakemelding"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.5 5.50003C19.9853 5.50003 22.0001 7.51476 22.0001 10.0001C22.0001 12.4853 19.9853 14.5001 17.5 14.5001H5.41432L7.70713 16.7929C8.09765 17.1834 8.09765 17.8166 7.70712 18.2071C7.3166 18.5976 6.68343 18.5976 6.29291 18.2071L2.29301 14.2072C1.9025 13.8167 1.90249 13.1835 2.293 12.793L6.29289 8.79291C6.68341 8.40238 7.31658 8.40236 7.70711 8.79288C8.09764 9.18339 8.09765 9.81656 7.70714 10.2071L5.41426 12.5001L17.5 12.5001C18.8808 12.5001 20.0001 11.3808 20.0001 10.0001C20.0001 8.61933 18.8808 7.50003 17.5 7.50003L14 7.5C13.4477 7.49999 13 7.05227 13 6.49999C13 5.9477 13.4477 5.49999 14 5.5L17.5 5.50003Z"
      fill={primaryColor}
    />
  </svg>
);

export const FeedbackSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for tilbakemelding"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.2499 3.25C13.1829 3.25 14.75 4.81701 14.75 6.75001C14.75 8.68302 13.1829 10.25 11.2499 10.25L3.81064 10.25L5.03027 11.4697C5.32316 11.7626 5.32315 12.2374 5.03026 12.5303C4.73736 12.8232 4.26249 12.8232 3.9696 12.5303L1.46967 10.0304C1.17678 9.73746 1.17678 9.2626 1.46966 8.96971L3.96959 6.46968C4.26248 6.17678 4.73735 6.17677 5.03025 6.46966C5.32315 6.76255 5.32316 7.23742 5.03027 7.53032L3.81061 8.75003L11.2499 8.75003C12.3545 8.75003 13.25 7.85459 13.25 6.75001C13.25 5.64544 12.3545 4.75 11.2499 4.75L10.5 4.75C10.0858 4.75 9.74997 4.41421 9.74997 4C9.74997 3.58579 10.0858 3.25 10.5 3.25L11.2499 3.25Z"
      fill={primaryColor}
    />
  </svg>
);
