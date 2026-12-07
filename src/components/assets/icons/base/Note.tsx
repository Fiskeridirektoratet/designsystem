import type { BaseIconProps } from "../types";

/**
 * @deprecated
 * Duplicate. Use Info
 */
export const Note = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av et utropstegn med en sirkel rundt seg"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12ZM22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM12.4628 13.0984C12.4159 13.332 12.2107 13.5 11.9725 13.5H11.9242C11.6796 13.5 11.4708 13.323 11.4309 13.0816L10.9121 9.944V7.5C10.9121 6.94772 11.3599 6.5 11.9121 6.5H12.0961C12.6484 6.5 13.0961 6.94771 13.0961 7.5V9.944L12.4628 13.0984ZM13.2361 16.104C13.2361 16.706 12.8721 17.168 11.9901 17.168C11.1081 17.168 10.7441 16.706 10.7441 16.104V15.768C10.7441 15.166 11.1081 14.704 11.9901 14.704C12.8721 14.704 13.2361 15.166 13.2361 15.768V16.104Z"
      fill={primaryColor}
    />
  </svg>
);

/**
 * @deprecated
 * Duplicate. Use InfoSmall
 */
export const NoteSmall = <T extends string>({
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
    aria-label={ariaLabel || "Ikon av et utropstegn med en sirkel rundt seg"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.5 8C13.5 11.0376 11.0376 13.5 8 13.5C4.96243 13.5 2.5 11.0376 2.5 8C2.5 4.96243 4.96243 2.5 8 2.5C11.0376 2.5 13.5 4.96243 13.5 8ZM15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8ZM8.31374 8.7169C8.27928 8.88182 8.13388 8.99998 7.96538 8.99998C7.7926 8.99998 7.64478 8.87587 7.61487 8.70569L7.25 6.62931V5.08331C7.25 4.6691 7.58579 4.33331 8 4.33331C8.41421 4.33331 8.75 4.6691 8.75 5.08331V6.62931L8.31374 8.7169ZM8.82393 10.736C8.82393 11.1373 8.58126 11.4453 7.99326 11.4453C7.40526 11.4453 7.1626 11.1373 7.1626 10.736V10.512C7.1626 10.1106 7.40526 9.80264 7.99326 9.80264C8.58126 9.80264 8.82393 10.1106 8.82393 10.512V10.736Z"
      fill={primaryColor}
    />
  </svg>
);
