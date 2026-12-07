import type { ReactElement } from "react";

import type { colorType } from "@fdir-react/components/data-presentation";

export interface SVGColors {
  circleColor: string;
  borderColor: string;
}

export const colors: Record<Exclude<colorType, "gray">, SVGColors> = {
  yellow: {
    circleColor: "#FFCD00",
    borderColor: "#FFDA47",
  },
  green: {
    circleColor: "#AEE09F",
    borderColor: "#D8EBD2",
  },
  red: {
    circleColor: "#FF6666",
    borderColor: "#FAC7C7",
  },
  purple: {
    circleColor: "#B1BAFF",
    borderColor: "#E0E2FF",
  },
  blue: {
    circleColor: "#71CED2",
    borderColor: "#D0EFF0",
  },
};

const colorTranslations: Record<Exclude<colorType, "gray">, string> = {
  yellow: "gul",
  green: "grønn",
  red: "rød",
  purple: "lilla",
  blue: "blå",
};

interface PillProps {
  color: Exclude<colorType, "gray">;
}
export const Pill = ({ color }: PillProps): ReactElement => {
  const { circleColor, borderColor } = colors[color];
  const ariaColor = colorTranslations[color];
  return (
    <svg
      role="img"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${ariaColor} sirkel`}
    >
      <circle cx="7" cy="7" r="4" fill={circleColor} />
      <rect x="0.5" y="0.5" width="13" height="13" rx="6.5" stroke={borderColor} />
    </svg>
  );
};
