type SwitchUncheckedProps = {
  disabled?: boolean;
};

export const SwitchUnchecked = ({ disabled }: SwitchUncheckedProps): React.JSX.Element => {
  if (disabled) {
    return (
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          fill="white"
          stroke="#DCE3E9"
          strokeWidth="2"
        />
      </svg>
    );
  } else {
    return (
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_i_7664_87)">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="white" />
        </g>
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="#436689" strokeWidth="2" />
        <defs>
          <filter
            id="filter0_i_7664_87"
            x="2"
            y="2"
            width="20"
            height="23"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="3" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.24 0" />
            <feBlend mode="normal" in2="shape" result="effect1_innerShadow_7664_87" />
          </filter>
        </defs>
      </svg>
    );
  }
};
