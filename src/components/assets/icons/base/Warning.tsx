import type { BaseIconProps } from "../types";

export const Warning = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for advarsel"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M20.744 21H3.25599C1.78522 21 0.817522 19.4659 1.45103 18.1385L8.81569 2.70781C9.31369 1.66439 10.367 1 11.5231 1H12.4769C13.633 1 14.6863 1.66439 15.1843 2.70781L22.549 18.1385C23.1825 19.4659 22.2148 21 20.744 21Z"
      stroke={primaryColor}
      strokeWidth="2"
    />
    <path
      d="M11.9724 13.5C12.2106 13.5 12.4157 13.332 12.4626 13.0984L13.096 9.944V7.5C13.096 6.94771 12.6483 6.5 12.096 6.5H11.912C11.3597 6.5 10.912 6.94772 10.912 7.5V9.944L11.4308 13.0816C11.4707 13.323 11.6795 13.5 11.9241 13.5H11.9724ZM11.99 17.168C12.872 17.168 13.236 16.706 13.236 16.104V15.768C13.236 15.166 12.872 14.704 11.99 14.704C11.108 14.704 10.744 15.166 10.744 15.768V16.104C10.744 16.706 11.108 17.168 11.99 17.168Z"
      fill={primaryColor}
    />
  </svg>
);

export const WarningSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon for advarsel"}
    aria-hidden={ariaHidden}
  >
    <path
      d="M13.8293 13.9167H2.17066C1.25143 13.9167 0.646617 12.9578 1.04256 12.1283L5.99762 1.74622C6.28812 1.13756 6.90253 0.75 7.57696 0.75H8.42304C9.09747 0.75 9.71188 1.13756 10.0024 1.74622L14.9574 12.1283C15.3534 12.9578 14.7486 13.9167 13.8293 13.9167Z"
      stroke={primaryColor}
      strokeWidth="1.5"
    />
    <path
      d="M7.96538 8.99998C8.13388 8.99998 8.27928 8.88182 8.31374 8.7169L8.75 6.62931V5.08331C8.75 4.6691 8.41421 4.33331 8 4.33331V4.33331C7.58579 4.33331 7.25 4.6691 7.25 5.08331V6.62931L7.61487 8.70569C7.64478 8.87587 7.7926 8.99998 7.96538 8.99998V8.99998ZM7.99326 11.4453C8.58126 11.4453 8.82393 11.1373 8.82393 10.736V10.512C8.82393 10.1106 8.58126 9.80264 7.99326 9.80264C7.40526 9.80264 7.1626 10.1106 7.1626 10.512V10.736C7.1626 11.1373 7.40526 11.4453 7.99326 11.4453Z"
      fill={primaryColor}
    />
  </svg>
);
