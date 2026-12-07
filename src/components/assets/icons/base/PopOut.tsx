import type { BaseIconProps } from "../types";

export const PopOut = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en firkant og en pil som peker mot den"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2 3C2 2.44772 2.44772 2 3 2H23C23.5523 2 24 2.44772 24 3V19C24 19.5523 23.5523 20 23 20H11V18H21.5C21.7761 18 22 17.7761 22 17.5V4.5C22 4.22386 21.7761 4 21.5 4H4.5C4.22386 4 4 4.22386 4 4.5V11H2V3Z"
      fill={primaryColor}
    />
    <path
      d="M2.875 13.5H8.5V19.125C8.5 19.3321 8.33211 19.5 8.125 19.5C7.91789 19.5 7.75 19.3321 7.75 19.125V14.75V14.25H7.25H2.875C2.66789 14.25 2.5 14.0821 2.5 13.875C2.5 13.6679 2.66789 13.5 2.875 13.5Z"
      fill={primaryColor}
      stroke={primaryColor}
    />
    <path
      d="M0.381282 20.3813C0.0395728 20.723 0.0395728 21.277 0.381282 21.6187C0.72299 21.9604 1.27701 21.9604 1.61872 21.6187L0.381282 20.3813ZM8.61872 14.6187C8.96043 14.277 8.96043 13.723 8.61872 13.3813C8.27701 13.0396 7.72299 13.0396 7.38128 13.3813L8.61872 14.6187ZM1.61872 21.6187L8.61872 14.6187L7.38128 13.3813L0.381282 20.3813L1.61872 21.6187Z"
      fill={primaryColor}
    />
  </svg>
);
