import type { ReactElement, ReactNode } from "react";
import React, { isValidElement } from "react";

export type ButtonGroupProps = {
  /** ReactNode som vil bli pakka inn i ButtonGroup. Typisk, fleire ButtonV1. */
  children: ReactNode;
  /** UU forklaring for gruppen (ikke per button). */
  ariaLabel?: string;
};

const hasNegativeProp = (
  child: ReactElement<unknown>,
): child is ReactElement<{ negative?: boolean }> =>
  typeof child.props === "object" && child.props !== null && "negative" in child.props;

/**
 * <h2>Retningslinjer for knappegruppe</h2>
 * Denne komponenten er en samling av Buttons, og elementene arver derfor akkurat de samme stilene derfra. I samlingen økes høyden på elementene fra 40 til 48 piksler for gi tilstrekkelig med luft.
 *
 * For at komponenten skal ha noe verdi i Figma er den satt sammen av 7 default-valg og plassering av ett negativt valg. Det negative valget kan slås av og på fra sidepanelet og overflødige valg skjules fra laglisten.
 *
 * Det negativet valget er trukket ut fra listen for å gi ekstra oppmerksomhet rundt at dette er et valg som har større konsekvens. Skulle det oppstå behov for flere enn ett negativt valg kan disse listes i én egen liste.
 *
 * Negative valg må ha prop'en <b>negative</b> satt til true.
 *
 */
export const ButtonGroup = ({ children, ariaLabel }: ButtonGroupProps): React.ReactElement => {
  const negativeChildren: ReactNode[] = [];
  const nonNegativeChildren: ReactNode[] = [];

  React.Children.forEach(children, (child) => {
    if (isValidElement(child)) {
      if (hasNegativeProp(child) && child.props.negative) {
        negativeChildren.push(child);
      } else {
        nonNegativeChildren.push(child);
      }
    }
  });

  return (
    <div className="fdir-secondary-button-group--container" role="group" aria-label={ariaLabel}>
      <div className="fdir-secondary-button-group">{nonNegativeChildren}</div>
      {negativeChildren && negativeChildren.length > 0 && (
        <div className="fdir-secondary-button-group--negative">{negativeChildren}</div>
      )}
    </div>
  );
};
