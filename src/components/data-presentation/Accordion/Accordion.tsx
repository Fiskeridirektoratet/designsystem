import type { ReactElement, ReactNode } from "react";
import { useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { ChevronDown } from "@fdir-react/components/assets/icons/base";
import { Typography } from "@fdir-react/components/data-presentation";

export interface AccordianItem {
  /** Tittelen til selve accordion elementet. Dersom en string wrappes elementet i
   * en Typography komponent */
  header: ReactNode;

  /** Elementet du vil skal vises når accordion åpnes, altså innholdet til accordion elementet */
  content: ReactElement;

  /** Valgfritt: om dette elementet skal være åpent ved første render */
  expanded?: boolean;
}

export interface AccordionProps {
  /** Et array av collapsables som utgjør selve accordion. */
  items: AccordianItem[];
}

const rootClass = "fdir-accordion";

/**
 * Trekkspill brukes i de tilfeller det er masse innhold og kanskje ikke alt er like aktuelt i alle tilfeller.
 * Da kan det være hensiktsmessig å kunne minimere deler av innholdet for å lettere kunne orientere seg.
 * Komponenten tar inn object med en string som er tittel på selve header og en React Element hvor utvikler selv
 * bestemmer hvordan innholdet skal se ut.
 *  */

export const Accordion = ({ items }: AccordionProps) => {
  // AccordionItems that should be expanded on first render
  const initialOpenIndices = items.reduce<number[]>((acc, item, index) => {
    if (item.expanded) {
      acc.push(index);
    }
    return acc;
  }, []);

  const [openIndices, setOpenIndices] = useState<number[]>(initialOpenIndices);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => {
      if (prev.includes(index)) {
        return prev.filter((i) => i !== index);
      }

      return [...prev, index];
    });
  };

  return (
    <div className={`${rootClass}`}>
      {items.map((item, index) => {
        const isOpen = openIndices.includes(index);
        const contentId = `accordion-content-${index}`;

        return (
          <div
            key={index}
            className={`${rootClass}__item-wrapper ${isOpen ? `${rootClass}__item-wrapper--open` : ""}`}
          >
            <div className="borderContainer" />
            <button
              className={`${rootClass}__header-wrapper ${isOpen ? "open" : ""}`}
              type="button"
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => toggleItem(index)}
            >
              {typeof item.header === "string" ? (
                <Typography marginBefore="none" marginAfter="none">
                  {item.header}
                </Typography>
              ) : (
                item.header
              )}
              <IconWrapper className={`${rootClass}__chevronIcon`} source={ChevronDown} />
            </button>
            {isOpen && (
              <div id={contentId} className={`${rootClass}__content-wrapper open`}>
                <div className={`${rootClass}__transition-wrapper`}>
                  <div className={`${rootClass}__padding-wrapper`}>{item.content}</div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
