import type { BaseIconProps } from "../types";

export const ExternalLink2 = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med pil for ekstern lenke"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 4C14.4477 4 14 4.44772 14 5C14 5.55228 14.4477 6 15 6H18.5858L11.2929 13.2929C10.9024 13.6834 10.9024 14.3166 11.2929 14.7071C11.6834 15.0976 12.3166 15.0976 12.7071 14.7071L20 7.41424V11C20 11.5523 20.4477 12 21 12C21.5523 12 22 11.5523 22 11V5C22 4.44772 21.5523 4 21 4H15Z"
      fill={primaryColor}
    />
    <path
      d="M13.3305 8.42678C13.488 8.26929 13.3765 8 13.1538 8H4C2.89543 8 2 8.89543 2 10V18C2 19.1046 2.89543 20 4 20H16C17.1046 20 18 19.1046 18 18V12.8462C18 12.6234 17.7307 12.5119 17.5732 12.6694L16.2929 13.9497C16.1054 14.1372 16 14.3916 16 14.6568V17C16 17.5523 15.5523 18 15 18H5C4.44772 18 4 17.5523 4 17L4 11C4 10.4477 4.44772 10 5 10H11.3431C11.6083 10 11.8627 9.89464 12.0502 9.70711L13.3305 8.42678Z"
      fill={primaryColor}
    />
  </svg>
);

export const ExternalLink2Small = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med pil for ekstern lenke"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.75016 2C9.33595 2 9.00016 2.33579 9.00016 2.75C9.00016 3.16421 9.33595 3.5 9.75016 3.5H12.4396L7.21991 8.71967C6.92702 9.01256 6.92702 9.48744 7.21991 9.78033C7.51281 10.0732 7.98768 10.0732 8.28057 9.78033L13.5002 4.56074V7.25C13.5002 7.66421 13.836 8 14.2502 8C14.6644 8 15.0002 7.66421 15.0002 7.25V3.5C15.0002 2.67157 14.3286 2 13.5002 2H9.75016Z"
      fill={primaryColor}
    />
    <path
      d="M10.7197 9.46241C10.579 9.60306 10.5 9.79382 10.5 9.99274V11.75C10.5 12.1642 10.1642 12.5 9.75 12.5H3.25C2.83579 12.5 2.5 12.1642 2.5 11.75L2.5 7.25C2.5 6.83579 2.83579 6.5 3.25 6.5H7.00745C7.20637 6.5 7.39713 6.42098 7.53779 6.28033L8.39134 5.42678C8.54883 5.26929 8.43729 5 8.21456 5H2.5C1.67157 5 1 5.67157 1 6.5V12.5C1 13.3284 1.67157 14 2.5 14H10.5C11.3284 14 12 13.3284 12 12.5V8.78563C12 8.5629 11.7307 8.45136 11.5732 8.60885L10.7197 9.46241Z"
      fill={primaryColor}
    />
  </svg>
);
