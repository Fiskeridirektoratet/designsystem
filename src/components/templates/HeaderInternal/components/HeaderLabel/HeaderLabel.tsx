import type { HeaderInternalProps } from "../../HeaderInternal";

export const HeaderLabel = ({
  label,
  homeUri,
  homeUriLabel,
}: Pick<HeaderInternalProps, "label" | "homeUri" | "homeUriLabel">) => (
  <a className="fdir-header-internal__label-container" href={homeUri} aria-label={homeUriLabel}>
    <span>{label}</span>
  </a>
);
