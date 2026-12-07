import type { BaseIconProps } from "../types";

export const Here = <T extends string>({
  mode,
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
    aria-label={ariaLabel || "Ikon med bilde av en lyseblå prikk"}
    aria-hidden={ariaHidden}
  >
    <circle cx="8" cy="8" r="4" fill={mode === "light" ? "#0D8387" : "#71CED2"} />
  </svg>
);
