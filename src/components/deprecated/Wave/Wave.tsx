/**
 * @deprecated
 * No longer in use in current design system, will likely be removed in future version
 */
export const Wave = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 1440 810"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label=""
    role="img"
  >
    <defs>
      <pattern id="wave" width="96" height="16" patternUnits="userSpaceOnUse">
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          d="M0,9.3C18.5,9.5,32,2,48,2c17,0,28.5,7.5,48,7.3"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="#ebeff2" />
    <rect width="100%" height="100%" fill="url(#wave)" />
  </svg>
);
