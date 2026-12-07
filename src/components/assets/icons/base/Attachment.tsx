import type { ReactElement } from "react";

import type { BaseIconProps } from "../types";

export const Attachment = <T extends string>({
  primaryColor,
  // @ts-expect-error old
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  secondaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med binders"}
    className={className}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.80042 10.6495C2.45727 12.9927 2.45727 16.7917 4.80042 19.1348C7.14356 21.478 10.9426 21.478 13.2857 19.1348L11.8715 17.7206C10.3094 19.2827 7.77673 19.2827 6.21463 17.7206C4.65253 16.1585 4.65253 13.6258 6.21463 12.0637L4.80042 10.6495Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.4677 8.88173L17.8819 10.2959C19.6393 8.53858 19.6393 5.68934 17.8819 3.93198C16.1246 2.17462 13.2753 2.17462 11.518 3.93198L12.9322 5.34619C13.9085 4.36988 15.4914 4.36988 16.4677 5.34619C17.444 6.3225 17.444 7.90542 16.4677 8.88173Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.62891 12.0637C6.45733 13.2353 6.45733 15.1348 7.62891 16.3064C8.80048 17.4779 10.7 17.4779 11.8715 16.3064L10.4573 14.8921C10.0668 15.2827 9.43364 15.2827 9.04312 14.8921C8.6526 14.5016 8.6526 13.8685 9.04312 13.4779L7.62891 12.0637Z"
      fill={primaryColor}
    />
    <path
      d="M11.5179 3.93201L12.9322 5.34622L6.21464 12.0637L4.80043 10.6495L11.5179 3.93201Z"
      fill={primaryColor}
    />
    <path
      d="M18.2355 11.3566C18.626 10.9661 19.2592 10.9661 19.6497 11.3566C20.0403 11.7472 20.0403 12.3803 19.6497 12.7709L13.2858 19.1348L11.8716 17.7206L18.2355 11.3566Z"
      fill={primaryColor}
    />
    <path
      d="M11.8715 7.82112C12.262 7.4306 12.8952 7.4306 13.2857 7.82112C13.6762 8.21164 13.6762 8.84481 13.2857 9.23533L9.04308 13.478L7.62887 12.0638L11.8715 7.82112Z"
      fill={primaryColor}
    />
    <path
      d="M16.4678 8.88171L17.882 10.2959L11.8716 16.3063L10.4574 14.8921L16.4678 8.88171Z"
      fill={primaryColor}
    />
  </svg>
);

export const AttachmentSmall = <T extends string>({
  primaryColor,
  ariaLabel,
  className,
  ariaHidden = true,
}: BaseIconProps<T>): ReactElement => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label={ariaLabel || "Ikon med binders"}
    aria-hidden={ariaHidden}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3.05029 6.2323C1.1953 8.08729 1.1953 11.0948 3.05029 12.9498C4.90528 14.8048 7.91282 14.8048 9.76781 12.9498L8.70715 11.8892C7.43794 13.1584 5.38016 13.1584 4.11095 11.8892C2.84175 10.62 2.84175 8.56216 4.11095 7.29296L3.05029 6.2323Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.0052 6.05549L12.0658 7.11615C13.4327 5.74931 13.4327 3.53324 12.0658 2.1664C10.699 0.799567 8.4829 0.799567 7.11607 2.1664L8.17673 3.22706C8.95778 2.44601 10.2241 2.44601 11.0052 3.22706C11.7862 4.00811 11.7862 5.27444 11.0052 6.05549Z"
      fill={primaryColor}
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.17163 7.64648C4.29295 8.52516 4.29295 9.94979 5.17163 10.8285C6.05031 11.7071 7.47493 11.7071 8.35361 10.8285L7.29295 9.7678C7.00006 10.0607 6.52518 10.0607 6.23229 9.7678C5.9394 9.47491 5.9394 9.00004 6.23229 8.70714L5.17163 7.64648Z"
      fill={primaryColor}
    />
    <path
      d="M7.11609 2.1665L8.17675 3.22716L4.11088 7.29303L3.05022 6.23237L7.11609 2.1665Z"
      fill={primaryColor}
    />
    <path
      d="M12.8225 7.77386C13.1153 7.48097 13.5902 7.48097 13.8831 7.77386C14.176 8.06675 14.176 8.54163 13.8831 8.83452L9.76777 12.9499L8.70711 11.8892L12.8225 7.77386Z"
      fill={primaryColor}
    />
    <path
      d="M7.98586 4.83226C8.27875 4.53938 8.75362 4.53939 9.04651 4.83227C9.33941 5.12517 9.3394 5.60005 9.0465 5.89295L6.23217 8.70714L5.17151 7.64648L7.98586 4.83226Z"
      fill={primaryColor}
    />
    <path
      d="M11.0052 6.05554L12.0659 7.1162L8.3536 10.8285L7.29294 9.76785L11.0052 6.05554Z"
      fill={primaryColor}
    />
  </svg>
);
