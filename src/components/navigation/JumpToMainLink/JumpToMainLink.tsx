export interface JumpToMainLinkProps {
  /** id refferanse til main i DOM, default er "content" */
  mainContentId?: string;
  /** Verdier må være "nn" eller "nb". */
  language?: "nn" | "nb";
}

const nbLinkText = "Hopp til hovedinnhold";
const nnLinkText = "Hopp til hovudinnhald";

/**
 * Link til <main> element i DOM, brukes for å hoppe over header på en nettside.
 * Dette er et uu-krav, slik at de som benytter tastatur-navigasjon på sider slipper å bla gjennom
 * hele header-komponenten for hver side de går inn på.
 * Komponenten skal være det første fokuserbare elementet på en nettside og må linke til hoveddelen
 * av siden.
 * Dette gjøres ved å benytte mainContentId-parameteren for å referere til <main>-element i DOM.
 * Language-parameteren brukes for å bestemme om siden er på nynorsk eller bokmål ('nn', 'nb').
 */
export const JumpToMainLink = ({ mainContentId, language }: JumpToMainLinkProps) => {
  const linkText = language === "nn" ? nnLinkText : nbLinkText;
  return (
    <div id="jump-to-main-link">
      <a href={`#${mainContentId ?? "content"}`}>{linkText}</a>
    </div>
  );
};
