import clsx from "clsx";

import { DraftContent } from "./svg/DraftContent";

export type StatusV2Type = "success" | "info" | "aware" | "fail" | "draft";

export interface StatusV2Props {
  /** Tekst som ligger til venstre */
  label: string;
  /** Tekst som ligger til høgre */
  content?: string;
  /** Angi type som bestemmer stil til status. Default er 'default' */
  type: StatusV2Type;
}

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4608&m=dev
 *
 *
 *  Status brukes til å vise statuser, frister og annen metainformasjon for søknader og rapporter.
 *  I utgangspunktet er det mulig å skrive egne tekster men disse bør/skal dog være konkrete og så korte som mulig.
 */

export const StatusV2 = ({ content, label, type }: StatusV2Props) => (
  <div className={clsx("fdir-statusV2", `fdir-statusV2--${type}`)}>
    <div className={clsx("fdir-statusV2__label", `fdir-statusV2__label--${type}`)}>{label}</div>
    {type === "draft" ? <DraftContent /> : <div className="fdir-statusV2__content">{content}</div>}
  </div>
);
