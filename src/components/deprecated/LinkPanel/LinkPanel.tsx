import type { MouseEventHandler } from "react";
import React from "react";
import { useMediaQuery } from "react-responsive";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";
import type { colorType } from "@fdir-react/components/data-presentation";

import { Badge, BadgeSmall, IconWrapper } from "@fdir-react/components/assets";
import { ChevronRight, ChevronRightSmall } from "@fdir-react/components/assets/icons/base";
import { StatusPill } from "@fdir-react/components/deprecated";

export type LinkPanelProps = {
  /** Tittel på panelet */
  title: string;
  /** id for HTML elementet */
  id?: string;
  /** Beskrivelse som vil vises i fet tekst under tittel */
  description?: string;
  /** Kort status som vises sammen med en farge satt av <code>statusColor</code> */
  status?: string;
  /** Farge for status */
  statusColor?: Exclude<colorType, "gray">;
  /** Ikon for panelet. Benytt største variant av ikon og husk å sette <code>iconSmall</code> */
  icon?: (props: BaseIconProps<string>) => React.ReactElement;
  /** Ikon for mobilversjon av panelet. Benytt <strong>small</strong> varianten av ikon */
  iconSmall?: (props: BaseIconProps<string>) => React.ReactElement;
  /** Indiker ny aktivitet med badge i høyre hjørne */
  badge?: boolean;
  /** Lenke til innhold */
  href?: string;
  /** Detaljbeskrivelse. Vises etter <code>description</code> */
  descriptionDetail?: string;
  /** Funksjon som kalles når knappen klikkes */
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

/**
 * @deprecated
 * Will be replaced by upcoming `LinkPanelV1` component.
 * @see https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=38148-16673&m=dev
 */
export const LinkPanel = ({
  title,
  id,
  description,
  status,
  statusColor = "green",
  icon,
  iconSmall,
  badge,
  href,
  descriptionDetail,
  onClick,
}: LinkPanelProps): React.ReactElement => {
  const isMobile = useMediaQuery({ query: "(max-width: 640px)" });
  const content = (
    <>
      {icon && !isMobile && (
        <div className="fdir-link-panel__icon">
          <IconWrapper source={icon} className="fdir-link-panel__icon--big" />
        </div>
      )}
      {iconSmall && isMobile && (
        <div className="fdir-link-panel__icon">
          <IconWrapper source={iconSmall} className="fdir-link-panel__icon--small" />
        </div>
      )}

      <div
        className={`fdir-link-panel__title ${!icon && "fdir-link-panel__title--no-icon"} ${
          status ? "fdir-link-panel__title--has-status" : ""
        }`}
      >
        {title}
      </div>

      <div className="fdir-link-panel__status-container">
        <div className="fdir-link-panel__status">
          {status && <StatusPill content={status} color={statusColor} />}
        </div>
      </div>

      <div className="fdir-link-panel__direction-icon">
        <IconWrapper source={ChevronRight} className="fdir-link-panel__direction-icon--big" />
        <IconWrapper
          source={ChevronRightSmall}
          className="fdir-link-panel__direction-icon--small"
        />
      </div>

      <div
        className={`fdir-link-panel__description ${
          !icon && "fdir-link-panel__description--no-icon"
        }`}
      >
        {description}
        {descriptionDetail && (
          <span className="fdir-link-panel__description--detail"> {descriptionDetail}</span>
        )}
      </div>

      {badge && (
        <div className="fdir-link-panel__badge">
          <Badge className="fdir-link-panel__badge--big" />
          <BadgeSmall className="fdir-link-panel__badge--small" />
        </div>
      )}
    </>
  );

  return href ? (
    <li>
      <a href={href} id={id} className="fdir-link-panel">
        {content}
      </a>
    </li>
  ) : (
    <li>
      <button id={id} onClick={onClick} className="fdir-link-panel">
        {content}
      </button>
    </li>
  );
};
