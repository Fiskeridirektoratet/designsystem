import type { BaseIconProps } from "../../types";

export const Delete = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av søppelbøtte"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.5 1C8.67157 1 8 1.67157 8 2.5V4H9.5V3.5C9.5 2.94772 9.94772 2.5 10.5 2.5H13.5C14.0523 2.5 14.5 2.94772 14.5 3.5V4H16V2.5C16 1.67157 15.3284 1 14.5 1H9.5Z"
      fill={primaryColor}
    />
    <path
      d="M1 5C1 4.44772 1.44772 4 2 4H22C22.5523 4 23 4.44772 23 5C23 5.55228 22.5523 6 22 6H2C1.44772 6 1 5.55228 1 5Z"
      fill={primaryColor}
    />
    <path
      d="M5.42781 23L4.07781 5H19.9222L18.5722 23H5.42781Z"
      stroke={primaryColor}
      strokeWidth="2"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 19.5C11.5858 19.5 11.25 19.1642 11.25 18.75V9.75C11.25 9.33579 11.5858 9 12 9C12.4142 9 12.75 9.33579 12.75 9.75V18.75C12.75 19.1642 12.4142 19.5 12 19.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.0296 19.4967C8.60671 19.5437 8.22959 19.2296 8.19932 18.8052L7.55125 9.71861C7.52262 9.31723 7.81608 8.9649 8.21601 8.92046C8.63889 8.87347 9.01602 9.18757 9.04629 9.61198L9.69435 18.6986C9.72298 19.1 9.42953 19.4523 9.0296 19.4967Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.9704 19.4968C14.5705 19.4523 14.277 19.1 14.3056 18.6986L14.9537 9.61196C14.984 9.18755 15.3611 8.87345 15.784 8.92044C16.1839 8.96488 16.4774 9.31722 16.4487 9.71859L15.8007 18.8052C15.7704 19.2296 15.3933 19.5437 14.9704 19.4968Z"
      fill={primaryColor}
    />
  </svg>
);

export const DeleteSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av søppelbøtte"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6 0.5C5.17157 0.5 4.5 1.17157 4.5 2V3H6V2.5C6 2.22386 6.22386 2 6.5 2H9.5C9.77614 2 10 2.22386 10 2.5V3H11.5V2C11.5 1.17157 10.8284 0.5 10 0.5H6Z"
      fill={primaryColor}
    />
    <path
      d="M0.5 3.75C0.5 3.33579 0.835786 3 1.25 3H14.75C15.1642 3 15.5 3.33579 15.5 3.75C15.5 4.16421 15.1642 4.5 14.75 4.5H1.25C0.835787 4.5 0.5 4.16421 0.5 3.75Z"
      fill={primaryColor}
    />
    <path
      d="M3.67677 15.0192L2.80991 3.75H13.1901L12.3232 15.0192C12.3132 15.1494 12.2046 15.25 12.074 15.25H3.92603C3.7954 15.25 3.68679 15.1494 3.67677 15.0192Z"
      stroke={primaryColor}
      strokeWidth="1.5"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 13C7.72386 13 7.5 12.7761 7.5 12.5V6.5C7.5 6.22386 7.72386 6 8 6V6C8.27614 6 8.5 6.22386 8.5 6.5V12.5C8.5 12.7761 8.27614 13 8 13V13Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.01973 12.9978C5.73781 13.0291 5.48639 12.8197 5.46621 12.5368L5.03417 6.47903C5.01508 6.21145 5.21072 5.97656 5.47734 5.94693V5.94693C5.75926 5.91561 6.01068 6.125 6.03086 6.40794L6.4629 12.4657C6.48199 12.7333 6.28635 12.9682 6.01973 12.9978V12.9978Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.98027 12.9978C9.71365 12.9682 9.51801 12.7333 9.53709 12.4657L9.96914 6.40797C9.98932 6.12504 10.2407 5.91564 10.5227 5.94696V5.94696C10.7893 5.97659 10.9849 6.21148 10.9658 6.47906L10.5338 12.5368C10.5136 12.8198 10.2622 13.0292 9.98027 12.9978V12.9978Z"
      fill={primaryColor}
    />
  </svg>
);
