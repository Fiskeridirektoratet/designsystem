import type { Color } from "@fdir-react/types/color";

export type IconMode = "light" | "dark" | "disabled-light" | "disabled-dark";

export interface BaseIconProps<T extends string> {
  /** Stroke/fill color used for the Icon. */
  primaryColor: Color<T>;
  /**
   * Kontraster primærfargen,
   * Contrasts the primary color, hovedsakelig brukt som bakgrunnsfyll.
   * Ikke alle ikoner implementerer dette, og velger heller transparante bakgrunner.
   * Det er derfor viktig å verifisere at ikonet har tilstrekkelig kontrast
   * mot bakgrunnen når sekundærfargen ikke er implementert.
   */
  secondaryColor?: Color<T>;
  /**
   * @deprecated
   * Bruk IconWrapper komponenten til å automatisk sette fargevariantene,
   * eller bruk `primaryColor` og `secondaryColor` direkte.
   */
  mode?: IconMode;
  /**
   * Beskrivende tekst som skal leses opp av skjermlesere.
   * Sendes videre til det underliggende SVG-elementet.
   */
  ariaLabel?: string;
  /**
   * Ekstra klassenavn som skal legges til.
   * Sendes videre til det underliggende SVG-elementet.
   */
  className?: string;
  /**
   * Forhindre skjermlesere fra å lese SVG-innhold.
   */
  ariaHidden?: boolean;
}
