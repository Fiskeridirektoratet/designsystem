import type { BaseIconProps } from "../types";

export function Biomass<T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) {
  return (
    <svg
      width="1.5rem"
      height="1.5rem"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 6C14 7.10457 13.1046 8 12 8C10.8954 8 10 7.10457 10 6C10 4.89543 10.8954 4 12 4C13.1046 4 14 4.89543 14 6ZM15.4649 8C15.8052 7.41165 16 6.72857 16 6C16 3.79086 14.2091 2 12 2C9.79086 2 8 3.79086 8 6C8 6.72857 8.19479 7.41165 8.53513 8H7.59111C6.65979 8 5.85174 8.64282 5.64232 9.55028L3.42407 19.1627C3.20717 20.1026 3.92103 21 4.88566 21H19.1145C20.0791 21 20.793 20.1026 20.5761 19.1627L18.3578 9.55028C18.1484 8.64282 17.3404 8 16.4091 8H15.4649ZM12 10H8.38662C7.92096 10 7.51694 10.3214 7.41223 10.7751L5.65551 18.3876C5.58321 18.7009 5.82117 19 6.14271 19H17.8575C18.179 19 18.417 18.7009 18.3446 18.3876L16.5879 10.7751C16.4832 10.3214 16.0792 10 15.6135 10H12Z"
        fill={primaryColor}
      />
    </svg>
  );
}

export const BiomassSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    width="1rem"
    height="1rem"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label={ariaLabel}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.5 4C9.5 4.82843 8.82843 5.5 8 5.5C7.17157 5.5 6.5 4.82843 6.5 4C6.5 3.17157 7.17157 2.5 8 2.5C8.82843 2.5 9.5 3.17157 9.5 4ZM10.5987 5.5C10.8539 5.05874 11 4.54643 11 4C11 2.34315 9.65685 1 8 1C6.34315 1 5 2.34315 5 4C5 4.54643 5.14609 5.05874 5.40135 5.5H4.75C4.01674 5.5 3.41055 6.03012 3.29 6.7534L1.94004 13.8356C1.83845 14.4451 2.31208 15 2.93001 15H13.07C13.688 15 14.1616 14.4451 14.06 13.8356L12.71 6.7534C12.5895 6.03012 11.9833 5.5 11.25 5.5H10.5987ZM8 7H5.36952C5.00991 7 4.70092 7.25524 4.63301 7.60837L3.55719 13.2028C3.52754 13.357 3.64569 13.5 3.80269 13.5H12.1974C12.3544 13.5 12.4725 13.357 12.4429 13.2028L11.367 7.60836C11.2991 7.25523 10.9901 7 10.6305 7L8 7Z"
      fill={primaryColor}
    />
  </svg>
);
