import type { BaseIconProps } from "../types";

export const Message = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et brev med en orange prikk"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2 6C2 4.89543 2.89543 4 4 4H15C15.5523 4 16 4.44772 16 5C16 5.55228 15.5523 6 15 6H5C4.44772 6 4 6.44772 4 7V17C4 17.5523 4.44772 18 5 18H19C19.5523 18 20 17.5523 20 17V11C20 10.4477 20.4477 10 21 10C21.5523 10 22 10.4477 22 11V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.1115 7.70872C6.67448 7.37102 6.04646 7.45154 5.70876 7.88855C5.37107 8.32557 5.45159 8.95359 5.8886 9.29129L10.1657 12.5963C11.2461 13.4312 12.754 13.4312 13.8344 12.5963L16.7485 10.3445C17.1751 10.0047 17.2511 9.38414 16.9165 8.9511C16.5788 8.51409 15.9507 8.43357 15.5137 8.77127L16.8887 7.70877C17.1798 7.48387 17.5555 7.44446 17.8738 7.57231C17.5555 7.4444 17.1797 7.48379 16.8886 7.70872L12.6115 11.0138C12.2514 11.292 11.7487 11.292 11.3886 11.0138L7.1115 7.70872Z"
      fill={primaryColor}
    />
    <circle cx="21" cy="5" r="3" fill="#FF9147" />
  </svg>
);

export const MessageSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av et brev med en orange prikk"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1 3.5C1 2.67157 1.67157 2 2.5 2H9.75C10.1642 2 10.5 2.33579 10.5 2.75C10.5 3.16421 10.1642 3.5 9.75 3.5H3.25C2.83579 3.5 2.5 3.83579 2.5 4.25V11.75C2.5 12.1642 2.83579 12.5 3.25 12.5H12.75C13.1642 12.5 13.5 12.1642 13.5 11.75V7.25C13.5 6.83579 13.8358 6.5 14.25 6.5C14.6642 6.5 15 6.83579 15 7.25V12.5C15 13.3284 14.3284 14 13.5 14H2.5C1.67157 14 1 13.3284 1 12.5V3.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.4369 8.9427C8.29333 8.98633 8.14458 9.00794 7.99588 9.00753C8.34748 9.00847 8.69935 8.88632 8.98234 8.64106L11.3036 6.62927C11.6167 6.35799 11.6505 5.88432 11.3792 5.57131C11.11 5.26065 10.6414 5.22498 10.3284 5.48965L8.00001 7.50754L7.99997 7.5075L7.99994 7.50753L4.74114 4.68324C4.62424 4.58192 4.48493 4.52316 4.34212 4.50561C4.10257 4.47619 3.85319 4.56272 3.68324 4.75881C3.41196 5.07183 3.4458 5.5455 3.75881 5.81678L7.01762 8.64107C7.41809 8.98815 7.9565 9.08869 8.4369 8.9427ZM8.98242 8.64107L12.2412 5.81678C12.2412 5.81677 12.2412 5.81677 12.2412 5.81677"
      fill={primaryColor}
    />
    <circle cx="14" cy="3" r="2" fill="#FF9147" />
  </svg>
);
