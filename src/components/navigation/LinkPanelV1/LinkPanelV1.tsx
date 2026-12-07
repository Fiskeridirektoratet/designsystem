import React from "react";
import type { FocusEventHandler, MouseEventHandler, ReactNode } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";
import type { StatusInlineProps } from "@fdir-react/components/data-presentation/StatusInlineV1";
import type {
  PanelComponentProps,
  PanelOverlayButton,
} from "@fdir-react/components/layout/Panel/Panel";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { Panel } from "@fdir-react/components/layout/Panel/Panel";

export type LinkPanelV1Props = {
  /** Beskrivelse som vil vises i nederste panelseksjon */
  description: string | ReactNode;
  /** Tittel på panelet */
  title: string;
  /** Ikon for panelet. Benytt <strong>small</strong> varianten av ikon */
  icon?: (props: BaseIconProps<string>) => React.ReactElement;
  /** id for HTML elementet */
  id?: string;
  /** Funksjon som kalles når knappen klikkes */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Kalles når musen går over knappen */
  onMouseEnter?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Kalles når knappen får fokus */
  onFocus?: FocusEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Lenke til innhold */
  href?: string;
  /** Valgfri status som vises i nederste panelseksjon */
  status?: StatusInlineProps;
  /** Valgfri status som vises i øverste panelseksjon */
  upperStatus?: StatusInlineProps;
  /** Indiker ny aktivitet med badge i høyre hjørne */
  badge?: boolean;
  /** Ikon og handling for knapp som legges til høyre i øverste felt */
  overlayButton?: PanelOverlayButton;
  /** Valgfri Panel komponent som brukes i stedet for button eller a tag. Trengs for å kunne bruke react-router med rett kontekst */
  PanelComponent?: ({ children, className }: PanelComponentProps) => ReactNode;
};

/**
 * Et <code>Link Panel</code> peker som regel videre til et skjema eller en innsendt søknad, eller en rapport.
 * Dette elementet er bygget opp av et ikon for type, en tittel og en detaljetekst i tillegg til en pil til høyre.
 * Elementet har også mulighet til å vise en status eller en frist. Spesifikt for miljørapporter så vil det vises tilstandskarakter.
 * Elementet støtter også en badge som indikerer ny aktivitet.
 *
 * Bruk utility-komponenten <code>ListWrapper</code> med <code>listType = "LinkPanel"</code> for å sette riktig mellomrom og padding mellom elementene.
 */

export const LinkPanelV1 = ({
  id,
  title,
  icon,
  onClick,
  onMouseEnter,
  onFocus,
  href,
  status,
  upperStatus,
  badge,
  overlayButton,
  description,
  PanelComponent,
}: LinkPanelV1Props): React.ReactElement => (
  <Panel
    id={id}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onFocus={onFocus}
    className="fdir-link-panel-v1"
    href={href}
    status={
      status
        ? {
            iconPosition: "right",
            ...status,
          }
        : undefined
    }
    upperStatus={
      upperStatus
        ? {
            iconPosition: "right",
            ...upperStatus,
          }
        : undefined
    }
    badge={badge}
    topContent={
      <Typography variant="ingress" className="fdir-panel__title" tag="span">
        {title}
      </Typography>
    }
    bottomContent={
      <span className="fdir-link-panel-v1__bottom">
        {!!icon && <IconWrapper source={icon} className="fdir-link-panel-v1__icon--small" />}
        {description}
      </span>
    }
    overlayButton={overlayButton}
    PanelComponent={PanelComponent}
  />
);
