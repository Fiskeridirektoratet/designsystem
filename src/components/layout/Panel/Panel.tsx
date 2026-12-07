import type { FocusEventHandler, MouseEventHandler, ReactNode } from "react";
import React from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { Badge, BadgeSmall, IconWrapper } from "@fdir-react/components/assets";
import { ChevronRightSmall } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import {
  StatusInlineV1,
  type StatusInlineProps,
} from "@fdir-react/components/data-presentation/StatusInlineV1/StatusInlineV1";
import clsx from "clsx";

export type PanelOverlayButton = {
  icon: (props: BaseIconProps<string>) => React.ReactElement;
  onClick: () => void;
  ariaLabel: string;
};

export type PanelComponentProps = {
  children: ReactNode;
  className?: string;
  onMouseEnter?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onFocus?: FocusEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

type PanelProps = {
  /** Innhold som vises i øverste (eller eneste) panelseksjon */
  topContent: ReactNode;
  /** Valgfritt innhold som vises i nederste panelseksjon. Ingen innhold, ingen seksjon */
  bottomContent?: ReactNode;
  /** Valgfrie ekstra klasser */
  className?: string;
  /** id for HTML elementet */
  id?: string;
  /** Valgfri funksjon som kalles når elementet klikkes */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Kalles når musen går over knappen */
  onMouseEnter?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Kalles når knappen får fokus */
  onFocus?: FocusEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Valgfri href. Avjør om penelet er en lenke eller en knapp */
  href?: string;
  /** Indiker ny aktivitet med badge i høyre hjørne */
  badge?: boolean;
  /** Valgfri konfigurasjon for ekstra knapp som legges over til høyre i øverste panelseksjon */
  overlayButton?: PanelOverlayButton;
  /** Valgfri status som vises i nederste panelseksjon */
  status?: StatusInlineProps;
  /** Valgfri status som vises i øverste panelseksjon */
  upperStatus?: StatusInlineProps;
  /** Valgfri streng som erstatter chevron */
  chevronReplacement?: string;
  /** Valgfri boolean for å fjerne interaktivitet og tilhørende styling */
  readOnly?: boolean;
  /** Valgfri Panel komponent som brukes i stedet for button eller a tag. Trengs for å kunne bruke react-router med rett kontekst */
  PanelComponent?: ({ children, className }: PanelComponentProps) => ReactNode;
};

/**
 * Grunnkomponent for bruk i ListPanelV1 og LinkPanelV1
 */

export const Panel = ({
  topContent,
  bottomContent,
  className,
  id,
  onClick,
  onMouseEnter,
  onFocus,
  href,
  badge,
  overlayButton,
  status,
  upperStatus,
  chevronReplacement,
  readOnly,
  PanelComponent,
}: PanelProps) => {
  const classes = clsx(
    "fdir-panel",
    className,
    { "fdir-panel-a-wrapper": !!href || !!PanelComponent },
    { "fdir-panel--read-only": !!readOnly },
  );

  let chevronOrReplacement: null | ReactNode = readOnly ? null : (
    <IconWrapper source={ChevronRightSmall} className="fdir-panel__top-content__chevron" />
  );
  if (chevronReplacement) {
    chevronOrReplacement = (
      <span className="fdir-panel__top-content--chevron-replacement">{chevronReplacement}</span>
    );
  }

  const content = (
    <>
      <div className="fdir-panel__top-content">
        <span className="fdir-panel__top-content-left">{topContent}</span>
        {(overlayButton || upperStatus || chevronOrReplacement) && (
          <span className="fdir-panel__top-content-right">
            {overlayButton && !upperStatus && (
              <div className="fdir-panel__overlay-button-placeholder" />
            )}
            {upperStatus && <StatusInlineV1 {...upperStatus} />}
            {chevronOrReplacement}
          </span>
        )}
      </div>
      {(bottomContent || status) && (
        <div className="fdir-panel__bottom-content">
          {bottomContent}
          {status && <StatusInlineV1 {...status} />}
        </div>
      )}
    </>
  );

  let panel = (
    <button
      id={id}
      className={classes}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
    >
      {content}
    </button>
  );

  if (PanelComponent) {
    panel = (
      <PanelComponent className={classes} onMouseEnter={onMouseEnter} onFocus={onFocus}>
        {content}
      </PanelComponent>
    );
  } else if (readOnly) {
    panel = <div className={classes}>{content}</div>;
  } else if (href) {
    panel = (
      <div className={classes}>
        <a id={id} href={href} onClick={onClick} onMouseEnter={onMouseEnter} onFocus={onFocus}>
          {content}
        </a>
      </div>
    );
  }

  return (
    <li className="fdir-panel__wrapping-li">
      {badge && (
        <>
          <Badge className="fdir-panel__badge fdir-panel__badge--big" />
          <BadgeSmall className="fdir-panel__badge fdir-panel__badge--small" />
        </>
      )}
      {panel}
      {overlayButton && (
        <ButtonV1
          ghost
          icon={overlayButton.icon}
          onClick={overlayButton.onClick}
          className="fdir-panel__overlayButton"
          ariaProps={{ "aria-label": overlayButton.ariaLabel }}
        />
      )}
    </li>
  );
};
