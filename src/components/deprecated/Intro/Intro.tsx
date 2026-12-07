import type { ReactElement } from "react";

import { Typography } from "@fdir-react/components/data-presentation";

export interface IntroBaseProps {
  headerTxt: string;
  ingress?: string;
  category?: string;
  introtext?: string;
  instructiontext?: string;
}

/**
 * ###Retningslinjer for bruk av Page Intro
 *
 * Sideintro-komponeneten består av en valgfri kategori-tag, en H1-sidetittel, ingress og introtekst.
 * Av alle disse er sidetittel obligatorisk, mens resten kan slås av og på ette behov.
 * Tekststiler for disse tekstene er satt og skal ikke tukles med.
 * komponenten er delt inn i to versjoner, en for innholdssider og en for skjemasider - som er de to mest utbredte malene vi har.
 * Sideintroen inkluderer fanenavigasjon, som også kan slås av og på etter behov.
 */

/** @deprecated
 * Intro is deprecated, ContentPageV2 now uses PageIntro.
 */

export const Intro = (props: IntroBaseProps): ReactElement | null => {
  const { category, headerTxt, ingress, introtext, instructiontext } = props;

  const instructionsLabel = (
    <Typography variant="body" className="intro__instructions">
      {instructiontext}
    </Typography>
  );

  return (
    <div className="intro-container">
      {category && <span className="intro__category">{category}</span>}
      <Typography
        variant="h1"
        marginAfter={category === undefined ? "none" : "medium"}
        marginBefore={ingress === undefined && introtext === undefined ? "none" : "medium"}
      >
        {headerTxt}
      </Typography>
      {ingress && <span className="intro__ingress">{ingress}</span>}
      {introtext && <div className="intro__intro-text">{introtext}</div>}
      {instructiontext && instructionsLabel}
    </div>
  );
};
