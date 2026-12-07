import type { BaseIconProps } from "../types";

export const ProgressSmall = <T extends string>({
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
    aria-label={ariaLabel || "Pil som peker nedover"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.00091 0C7.44862 0 7.00091 0.447715 7.00091 1V12H6.00091C5.58888 12 5.35369 12.4704 5.60091 12.8L7.60091 15.4667C7.80091 15.7333 8.20091 15.7333 8.40091 15.4667L10.4009 12.8C10.6481 12.4704 10.4129 12 10.0009 12H9.00091V1C9.00091 0.447715 8.55319 0 8.00091 0Z"
      fill={primaryColor}
    />
  </svg>
);
