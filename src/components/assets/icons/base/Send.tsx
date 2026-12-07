import type { BaseIconProps } from "../types";

export const Send = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å sende"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M21.4285 13.0259C21.7737 12.8879 22 12.5536 22 12.1819C22 11.8101 21.7737 11.4758 21.4285 11.3378L3.24671 4.06505C2.89627 3.92488 2.49567 4.01582 2.2401 4.29357C1.98454 4.57132 1.92717 4.97809 2.09597 5.31568L5.52905 12.1819L2.09597 19.048C1.92717 19.3856 1.98453 19.7924 2.2401 20.0701C2.49567 20.3479 2.89627 20.4388 3.24671 20.2987L21.4285 13.0259ZM7.10728 11.2727L4.79153 6.64122L18.6431 12.1819L4.79153 17.7225L7.10731 13.0909L12 13.0909L12.9091 12.1818L12 11.2727L7.10728 11.2727Z"
      fill={primaryColor}
    />
  </svg>
);

export const SendSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å sende"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.8049 8.66662C15.0775 8.55759 15.2562 8.29359 15.2562 8.00002C15.2562 7.70645 15.0775 7.44245 14.8049 7.33342L2.24083 2.30779C1.96407 2.19708 1.64769 2.26891 1.44586 2.48826C1.24403 2.70761 1.19873 3.02885 1.33203 3.29546L3.68431 8.00002L1.33203 12.7046C1.19873 12.9712 1.24403 13.2924 1.44586 13.5118C1.64769 13.7311 1.96407 13.803 2.24083 13.6923L14.8049 8.66662ZM4.97561 7.37185L3.46083 4.3423L12.6051 8.00002L3.46083 11.6577L4.88583 8.80775H8.16651L8.88446 8.0898L8.16651 7.37185H4.97561Z"
      fill={primaryColor}
    />
  </svg>
);
