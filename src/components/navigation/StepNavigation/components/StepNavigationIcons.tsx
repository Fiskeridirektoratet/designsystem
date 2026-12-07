import clsx from "clsx";

interface Props {
  className?: string;
  label: string;
}

export const WarningPassive = ({ className, label }: Props) => (
  <svg
    width="1.375rem"
    height="1.375rem"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={label}
    className={className}
  >
    <circle cx="11" cy="11" r="9.5" fill="#FAC7C7" />
    <circle cx="11" cy="11" r="10" stroke="white" strokeOpacity="0.72" />
    <path
      d="M10.9784 12.5C11.2166 12.5 11.4217 12.332 11.4686 12.0984L12.102 8.944V6.5C12.102 5.94771 11.6543 5.5 11.102 5.5H10.918C10.3657 5.5 9.918 5.94772 9.918 6.5V8.944L10.4368 12.0816C10.4767 12.323 10.6854 12.5 10.9301 12.5H10.9784ZM10.996 16.168C11.878 16.168 12.242 15.706 12.242 15.104V14.768C12.242 14.166 11.878 13.704 10.996 13.704C10.114 13.704 9.75 14.166 9.75 14.768V15.104C9.75 15.706 10.114 16.168 10.996 16.168Z"
      fill="#04294D"
    />
  </svg>
);

export const WarningActive = ({ className, label }: Props) => (
  <svg
    width="1.375rem"
    height="1.375rem"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={label}
    className={className}
  >
    <circle cx="10.5" cy="10.5" r="10" fill="white" stroke="#CC0000" />
    <path
      d="M10.4784 12C10.7166 12 10.9217 11.832 10.9686 11.5984L11.602 8.444V6C11.602 5.44771 11.1543 5 10.602 5H10.418C9.86571 5 9.418 5.44772 9.418 6V8.444L9.93679 11.5816C9.97671 11.823 10.1854 12 10.4301 12H10.4784ZM10.496 15.668C11.378 15.668 11.742 15.206 11.742 14.604V14.268C11.742 13.666 11.378 13.204 10.496 13.204C9.614 13.204 9.25 13.666 9.25 14.268V14.604C9.25 15.206 9.614 15.668 10.496 15.668Z"
      fill="#04294D"
    />
  </svg>
);

export const CheckPassive = ({ className, label }: Props) => (
  <svg
    width="1.375rem"
    height="1.375rem"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={label}
    className={className}
  >
    <circle cx="11" cy="11" r="9.5" fill="#D8EBD2" />
    <circle cx="11" cy="11" r="10" stroke="white" strokeOpacity="0.72" />
    <g clipPath="url(#clip0_28547_993)">
      <path
        d="M7 12L9.5 14.5C10.5 12.1667 12.3333 9.83333 15 7.5"
        stroke="#04294D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_28547_993">
        <rect width="10" height="10" fill="white" transform="translate(6 6)" />
      </clipPath>
    </defs>
  </svg>
);

export const CheckActive = ({ className, label }: Props) => (
  <svg
    width="1.375rem"
    height="1.375rem"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={label}
    className={className}
  >
    <circle cx="10.5" cy="10.5" r="10" fill="white" stroke="#008000" />
    <g clipPath="url(#clip0_28547_1073)">
      <path
        d="M6.5 11.5L9 14C10 11.6667 11.8333 9.33333 14.5 7"
        stroke="#04294D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_28547_1073">
        <rect width="10" height="10" fill="white" transform="translate(5.5 5.5)" />
      </clipPath>
    </defs>
  </svg>
);
export const DownwardArrow = (stepsLength: number, index: number, isSubStep: boolean) =>
  stepsLength > index + 1 && (
    <span className={clsx("fdir-navigation-steps__item-arrow", { "sub-arrow": isSubStep })}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="0.75rem"
        height="0.75rem"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.99975 0C5.58554 0 5.24975 0.335786 5.24975 0.75V7H3.04098C2.62172 7 2.38864 7.48497 2.65054 7.81235L5.61023 11.512C5.81039 11.7622 6.19094 11.7622 6.3911 11.512L9.35079 7.81235C9.61269 7.48497 9.37961 7 8.96035 7H6.74975V0.75C6.74975 0.335786 6.41396 0 5.99975 0Z"
          fill="#D0D9E1"
        />
      </svg>
    </span>
  );

export const AddNew = ({ className, label }: Props) => (
  <svg
    width="1.375rem"
    height="1.375rem"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label={label}
    className={`svg-addition ${className}`}
  >
    <circle cx="11" cy="11" r="9" fill="white" stroke="#0D7E82" className="add-new-circle" />
    <path
      d="M11 6C10.4477 6 10 6.4477 10 7V10H7C6.4477 10 6 10.4477 6 11C6 11.5523 6.4477 12 7 12H10V15C10 15.5523 10.4477 16 11 16C11.5523 16 12 15.5523 12 15V12H15C15.5523 12 16 11.5523 16 11C16 10.4477 15.5523 10 15 10H12V7C12 6.4477 11.5523 6 11 6Z"
      fill="#0D7E82"
      className="add-new-path"
    />
  </svg>
);
