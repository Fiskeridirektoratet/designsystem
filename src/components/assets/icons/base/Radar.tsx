import type { BaseIconProps } from "../types";

export const Radar = <T extends string>({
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
    aria-label={ariaLabel || "Ikon med bilde av en radar"}
    aria-hidden={ariaHidden}
  >
    <circle
      cx="10"
      cy="10"
      r="10"
      transform="matrix(-1 0 0 1 22 2)"
      fill="url(#paint0_angular_19291_13337)"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20ZM12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22Z"
      fill="url(#paint1_angular_19291_13337)"
    />
    <circle cx="2" cy="2" r="2" transform="matrix(-1 0 0 1 14 10)" fill="#14406B" />
    <path d="M12 12L20 4" stroke="#14406B" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <radialGradient
        id="paint0_angular_19291_13337"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(10 10) rotate(-135) scale(9.42809)"
      >
        <stop stopColor="white" />
        <stop offset="1" stopColor="#A1B3C4" />
      </radialGradient>
      <radialGradient
        id="paint1_angular_19291_13337"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(12 12) rotate(-45) scale(9.42809)"
      >
        <stop stopColor="#D0D9E1" />
        <stop offset="1" stopColor="#14406B" />
      </radialGradient>
    </defs>
  </svg>
);

export const RadarLite = <T extends string>({
  // @ts-expect-error old
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
    aria-label={ariaLabel || "Ikon med bilde av en bjelle med en orange prikk"}
    aria-hidden={ariaHidden}
  >
    <circle
      cx="7"
      cy="7"
      r="7"
      transform="matrix(-1 0 0 1 15 1)"
      fill="url(#paint0_angular_19291_13336)"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 13.5C4.96243 13.5 2.5 11.0376 2.5 8C2.5 4.96243 4.96243 2.5 8 2.5C11.0376 2.5 13.5 4.96243 13.5 8C13.5 11.0376 11.0376 13.5 8 13.5ZM8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15Z"
      fill="url(#paint1_angular_19291_13336)"
    />
    <circle cx="1" cy="1" r="1" transform="matrix(-1 0 0 1 9 7)" fill="#14406B" />
    <path d="M8 8L13.25 2.75" stroke="#14406B" strokeWidth="1.5" strokeLinecap="round" />
    <defs>
      <radialGradient
        id="paint0_angular_19291_13336"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(7 7) rotate(-135) scale(6.59966)"
      >
        <stop stopColor="white" />
        <stop offset="1" stopColor="#A1B3C4" />
      </radialGradient>
      <radialGradient
        id="paint1_angular_19291_13336"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(8 8) rotate(-45) scale(6.59966)"
      >
        <stop stopColor="#D0D9E1" />
        <stop offset="1" stopColor="#14406B" />
      </radialGradient>
    </defs>
  </svg>
);
