import type { BaseIconProps } from "../../types";

export const Edit = <T extends string>({
  mode,
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av blyant for redigering"}
  >
    <path d="M0 23H24V24H0V23Z" fill={mode === "light" ? "#0D8387" : "#71CED2"} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.0947 4.65533L5.44586 16.3041C5.3177 16.4323 5.22678 16.5929 5.18282 16.7687L4.5 19.5L7.23129 18.8172C7.40712 18.7732 7.5677 18.6823 7.69586 18.5541L19.3447 6.90533L17.0947 4.65533ZM18.1553 3.59467L20.4053 5.84467L22.1464 4.10354C22.3417 3.90828 22.3417 3.59169 22.1464 3.39643L20.6036 1.85354C20.4083 1.65828 20.0917 1.65828 19.8964 1.85354L18.1553 3.59467Z"
      fill={primaryColor}
    />
  </svg>
);

export const EditSmall = <T extends string>({
  mode,
  primaryColor,
  ariaLabel,
  className,
}: BaseIconProps<T>) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med bilde av blyant for redigering"}
  >
    <rect y="15" width="16" height="1" fill={mode === "light" ? "#0D8387" : "#71CED2"} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.3964 3.10355L3.69586 10.8041C3.5677 10.9323 3.47678 11.0929 3.43282 11.2687L3 13L4.73129 12.5672C4.90712 12.5232 5.0677 12.4323 5.19586 12.3041L12.8964 4.60355L11.3964 3.10355ZM12.1035 2.39644L13.6035 3.89644L14.6464 2.85354C14.8417 2.65828 14.8417 2.34169 14.6464 2.14643L13.8536 1.35354C13.6583 1.15828 13.3417 1.15828 13.1464 1.35354L12.1035 2.39644Z"
      fill={primaryColor}
    />
  </svg>
);
