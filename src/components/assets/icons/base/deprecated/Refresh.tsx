import type { BaseIconProps } from "../../types";

export const RefreshSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for å oppdatere"}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8H16C16 12.4183 12.4183 16 8 16C5.79086 16 3.79086 15.1046 2.34315 13.6569L3.40381 12.5962C4.58007 13.7725 6.20507 14.5 8 14.5ZM14.7849 3.75944C13.3707 1.50152 10.8607 0 8 0C3.58172 0 0 3.58172 0 8H1.5C1.5 4.41015 4.41015 1.5 8 1.5C10.3243 1.5 12.3637 2.71999 13.5127 4.55455L14.7849 3.75944Z"
      fill={primaryColor}
    />
    <path
      d="M0.876502 11.1235L1.2112 14.8052L4.55817 11.4582L0.876502 11.1235Z"
      fill={primaryColor}
    />
    <path d="M15.1235 4.8765L14.7888 1.19483L11.4418 4.5418L15.1235 4.8765Z" fill={primaryColor} />
  </svg>
);
