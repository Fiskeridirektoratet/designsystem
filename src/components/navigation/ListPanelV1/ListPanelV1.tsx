import React from "react";
import type { FocusEventHandler, ReactNode, MouseEventHandler } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";
import type { StatusInlineProps } from "@fdir-react/components/data-presentation/StatusInlineV1";
import type { PanelComponentProps } from "@fdir-react/components/layout/Panel/Panel";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { Panel } from "@fdir-react/components/layout/Panel/Panel";
import clsx from "clsx";

interface ListPanelV1Props {
  /** id for HTML elementet */
  id?: string;
  /** Tittel som vises i øverste eller eneste panelseksjon */
  title: string;
  /** Valgfritt ikon som vises forran tittel */
  icon?: (props: BaseIconProps<string>) => React.ReactElement;
  /** Valgfri prop for å ikke vise ikon i mobilvisning */
  noMobileIcon?: boolean;
  /** Valgfri prop for tillate to linjer med tekst i tittel */
  allowTwoLines?: boolean;
  /** Valgfri funksjon som kalles når elementet klikkes */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Kalles når musen går over knappen */
  onMouseEnter?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Kalles når knappen får fokus */
  onFocus?: FocusEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Valgfri href. Avjør om penelet er en lenke eller en knapp */
  href?: string;
  /** Valgfri status som vises i nederste panelseksjon */
  status?: StatusInlineProps;
  /** Indiker ny aktivitet med badge i høyre hjørne */
  badge?: boolean;
  /** Valgfri streng som erstatter chevron */
  chevronReplacement?: string;
  /** Valgfri Panel komponent som brukes i stedet for button eller a tag. Trengs for å kunne bruke react-router med rett kontekst */
  PanelComponent?: ({ children, className }: PanelComponentProps) => ReactNode;
}

/**
 * <h2>Retningslinjer for listepanel</h2>
 * Dette elementet skal brukes for lengre lister på et underordnet nivå når vi har mindre informasjon å vise per element.
 * Aktuelle listepunkter for lister som dette har ofte en tilleggsverdi eller status.
 *
 * Det er mulig å bruke ListPanel som HTMLAnchorElement, og samtidig oppgi onClick funksjon som props.
 * Dette er nødvendig, i noen tilfeller, for å lagre bruker-navigasjon historie før navigeringen blir utført.
 */
export const ListPanelV1 = ({
  id,
  title,
  icon,
  noMobileIcon,
  allowTwoLines,
  onClick,
  onMouseEnter,
  onFocus,
  href,
  status,
  badge,
  chevronReplacement,
  PanelComponent,
}: ListPanelV1Props): React.ReactElement => (
  <Panel
    id={id}
    className={`fdir-list-panel-v1 ${noMobileIcon ? "fdir-list-panel-v1--no-mobile-icon" : ""}`}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onFocus={onFocus}
    href={href}
    status={status}
    badge={badge}
    topContent={
      <Typography
        variant="ingress"
        className={clsx("fdir-panel__title", { allowTwoLines })}
        tag="span"
      >
        {icon && <IconWrapper source={icon} />}
        {allowTwoLines ? <span className="twoLines">{title}</span> : title}
      </Typography>
    }
    chevronReplacement={chevronReplacement}
    PanelComponent={PanelComponent}
    readOnly={!onClick && !href && !PanelComponent}
  />
);
