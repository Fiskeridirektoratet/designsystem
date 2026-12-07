import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const StepOne = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tallet en"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <rect x="0.5" y="0.5" width="23" height="23" rx="3.5" fill="white" stroke={primaryColor} />
    <path
      d="M9 17V15.502H11.688V8.55803H11.562L9.434 11.078L8.286 10.112L10.708 7.22803H13.494V15.502H15.734V17H9Z"
      fill="#04294D"
    />
  </svg>
);

export const StepOneSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med tallet en"}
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
      d="M6 11.5V10.43H7.92V5.47002H7.83L6.31 7.27002L5.49 6.58002L7.22 4.52002H9.21V10.43H10.81V11.5H6Z"
      fill="#04294D"
    />
  </svg>
);
