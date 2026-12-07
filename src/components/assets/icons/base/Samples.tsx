import type { BaseIconProps } from "../types";

export const Samples = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    className={className}
    aria-label={ariaLabel || "Ikon med bilde av dråpe"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.6036 10.073C17.6704 11.6199 18 12.7313 18 14C18 17.3137 15.3137 20 12 20C8.68629 20 6 17.3137 6 14C6 12.7313 6.32957 11.6199 7.39643 10.073C8.23337 8.8594 9.47542 7.44707 11.2884 5.5711C11.6773 5.16861 12.3227 5.16861 12.7116 5.5711C14.5246 7.44707 15.7666 8.8594 16.6036 10.073ZM13.4084 3.42006C18.3173 8.42057 20 10.7896 20 14C20 18.4183 16.4183 22 12 22C7.58172 22 4 18.4183 4 14C4 10.7896 5.68272 8.42057 10.5916 3.42006C11.3654 2.63186 12.6346 2.63186 13.4084 3.42006Z"
      fill={primaryColor}
    />
  </svg>
);

export const SamplesSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    className={className}
    aria-label={ariaLabel || "Ikon med bilde av dråpe"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.0212 6.86019C11.7724 7.93341 12 8.63844 12 9.5C12 11.7091 10.2091 13.5 8 13.5C5.79086 13.5 4 11.7091 4 9.5C4 8.63844 4.2276 7.93341 4.97885 6.86019C5.53962 6.05908 6.32942 5.13845 7.44025 3.88513C7.73772 3.5495 8.26228 3.5495 8.55975 3.88513C9.67058 5.13845 10.4604 6.05908 11.0212 6.86019ZM9.00452 2.12767C12.2539 5.7735 13.5 7.22138 13.5 9.5C13.5 12.5376 11.0376 15 8 15C4.96243 15 2.5 12.5376 2.5 9.5C2.5 7.22138 3.7461 5.7735 6.99548 2.12767C7.53027 1.52763 8.46973 1.52763 9.00452 2.12767Z"
      fill={primaryColor}
    />
  </svg>
);
