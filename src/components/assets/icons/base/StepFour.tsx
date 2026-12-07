import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const StepFour = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tallet fire"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" fill="white" stroke={primaryColor} />
    <path
      d="M12.224 17V15.11H7.80005V13.542L11.692 7.22803H13.974V13.682H15.248V15.11H13.974V17H12.224ZM9.31205 13.682H12.224V9.02003H12.112L9.31205 13.682Z"
      fill="#04294D"
    />
  </svg>
);
export const StepFourSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tallet fire"}
    aria-hidden={ariaHidden}
  >
    <rect
      x="0.375"
      y="0.375"
      width="15.25"
      height="15.25"
      rx="2.625"
      fill="white"
      stroke={primaryColor}
      strokeWidth="0.75"
    />
    <path
      d="M8.31991 11.5V10.15H5.15991V9.03002L7.93991 4.52002H9.56991V9.13002H10.4799V10.15H9.56991V11.5H8.31991ZM6.23991 9.13002H8.31991V5.80002H8.23991L6.23991 9.13002Z"
      fill="#04294D"
    />
  </svg>
);
