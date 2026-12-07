import type { BaseIconProps } from "../types";

export const Notice = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av en snakkeboble med en oransje prikk"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.9087 20.4855C10.5088 21.152 10.9889 22 11.7662 22H20.6573C21.4508 22 21.9282 21.1203 21.4958 20.455L16.8724 13.3421C16.4695 12.7223 15.5567 12.7388 15.1764 13.3726L10.9087 20.4855ZM13.7596 19.6214C13.6596 19.788 13.7796 20 13.9739 20H18.354C18.5523 20 18.6717 19.7801 18.5636 19.6137L16.286 16.1097C16.1852 15.9548 15.957 15.9589 15.862 16.1173L13.7596 19.6214Z"
      fill={primaryColor}
    />
    <path
      d="M4 4C4 2.89543 4.89543 2 6 2H13.1716C13.702 2 14.2107 2.21071 14.5858 2.58579L19.4142 7.41421C19.7893 7.78929 20 8.29799 20 8.82843V11C20 11.5523 19.5523 12 19 12C18.4477 12 18 11.5523 18 11V9.41421C18 9.149 17.8946 8.89464 17.7071 8.70711L13.2929 4.29289C13.1054 4.10536 12.851 4 12.5858 4H7C6.44772 4 6 4.44772 6 5V19C6 19.5523 6.44772 20 7 20H7.5C8.05228 20 8.5 20.4477 8.5 21C8.5 21.5523 8.05228 22 7.5 22H6C4.89543 22 4 21.1046 4 20V4Z"
      fill={primaryColor}
    />
  </svg>
);

export const NoticeSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av en snakkeboble med en oransje prikk"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M2.5 2.5C2.5 1.67157 3.17157 1 4 1H8.37868C8.7765 1 9.15804 1.15804 9.43934 1.43934L13.0607 5.06066C13.342 5.34197 13.5 5.7235 13.5 6.12132V7.25C13.5 7.66421 13.1642 8 12.75 8C12.3358 8 12 7.66421 12 7.25V6L8.5 2.5H4.75C4.33579 2.5 4 2.83579 4 3.25V12.75C4 13.1642 4.33579 13.5 4.75 13.5H5.25C5.66421 13.5 6 13.8358 6 14.25C6 14.6642 5.66421 15 5.25 15H4C3.17157 15 2.5 14.3284 2.5 13.5V2.5Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.89943 13.3066C9.84507 13.3897 9.90472 13.5 10.0041 13.5H12.496C12.5953 13.5 12.655 13.3897 12.6006 13.3066L11.3546 11.401C11.3053 11.3255 11.1947 11.3255 11.1454 11.401L9.89943 13.3066ZM7.75877 13.8396L10.6223 9.46005C10.9183 9.0073 11.5817 9.0073 11.8777 9.46005L14.7413 13.8396C15.0674 14.3384 14.7095 15 14.1135 15H8.3865C7.7905 15 7.43261 14.3384 7.75877 13.8396Z"
      fill={primaryColor}
    />
  </svg>
);
