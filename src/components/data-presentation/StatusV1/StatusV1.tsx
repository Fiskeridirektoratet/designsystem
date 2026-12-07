import clsx from "clsx";

import { DraftContent } from "./svg/DraftContent";

export type StatusType = "default" | "success" | "info" | "aware" | "fail" | "draft";

export interface StatusV1Props {
  /** Tekst som ligger til venstre */
  label: string;
  /** Tekst som ligger til høgre */
  content?: string;
  /** Angi type som bestemmer stil til status. Default er 'default' */
  type?: StatusType;
}

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4608&m=dev
 *
 *
 *  Status brukes til å vise statuser, frister og annen metainformasjon for søknader og rapporter.
 *  I utgangspunktet er det mulig å skrive egne tekster men disse bør/skal dog være konkrete og så korte som mulig.
 */

/** @deprecated StatusV1 has been split in two
 * The 'default' case has been replaced by {@link MetaDataV1} the rest by {@link StatusV2}
 */
export const StatusV1 = ({ content, label, type = "default" }: StatusV1Props) => (
  <div className={clsx("fdir-status", `fdir-status--${type}`)}>
    <div className={clsx("fdir-status__label", `fdir-status__label--${type}`)}>{label}</div>
    {type === "draft" ? <DraftContent /> : <div className="fdir-status__content">{content}</div>}
  </div>
);
