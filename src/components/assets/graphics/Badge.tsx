import React from "react";

type BadgeProps = {
  className?: string;
};
export const Badge = ({ className }: BadgeProps): React.ReactElement => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={className}
  >
    <circle cx="8" cy="8" r="7" fill="#FF6666" stroke="white" strokeWidth="2" />
  </svg>
);
export const BadgeSmall = ({ className }: BadgeProps): React.ReactElement => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    className={className}
  >
    <circle cx="6" cy="6" r="5" fill="#FF6666" stroke="white" strokeWidth="2" />
  </svg>
);
