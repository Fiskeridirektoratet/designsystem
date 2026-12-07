import type { MouseEventHandler, ReactElement, ReactNode } from "react";
import React, { useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { CloseIconButton } from "@fdir-react/components/buttons/CloseIconButton/CloseIconButton";
import { Typography, type HeadingTagTypes } from "@fdir-react/components/data-presentation";
import { Attention, AttentionSmall, Check, CheckSmall, Info, InfoSmall } from "@fdir-react/icons";
import clsx from "clsx";

export type AlertTypes = "danger" | "warning" | "success" | "info";
export type AlertIcons = "Check" | "Info" | "Attention";

export interface AlertProps {
  children?: ReactNode;
  closeButtonOnClick?: MouseEventHandler<HTMLButtonElement>;
  showCloseButton?: boolean;
  title: ReactNode;
  titleTag?: HeadingTagTypes;
  type: AlertTypes;
  icon: AlertIcons;
  className?: string;
  ariaLabel?: string;
}

/**
 * ###Retningslinjer for bruk av meldinger
 *
 * Disse meldingene skal ligge faste plasser, og ikke
 * innimellom andre komponenter/elementer. Boksene begrenses til 704 piksler i bredden (som
 * tilsvarer 7 kolonner i gridet). Meldingsboksene skal brukes til å by på nyttig informasjon
 * relatert til innhold eller en handling brukeren skal utføre. Det vil som regel gi mening å
 * plassere disse som en innledning til innholdet på siden.
 *
 * Det er ikke meningen at meldingene skal inneholde masse tekst. Gi korte og tydelige beskjeder.
 * Skulle det være masse, viktig eller nyttig informasjon knyttet til meldingen bør tekstlenken
 * brukes til å peke videre til en informasjonsside. Knapper skal ikke benyttes i
 * meldingsboksene.
 *
 * Det bør begrenses til å vise bare én melding per side/handling. En
 * meldingsboks kan vises med eller uten valget for å fjerne meldingen.
 */

export const Alert = (props: AlertProps): ReactElement | null => {
  const {
    title,
    titleTag,
    children,
    showCloseButton = true,
    closeButtonOnClick,
    type,
    icon,
    className,
    ariaLabel,
  } = props;
  const [visible, setVisible] = useState(true);

  const iconMap = {
    Check: { large: Check, small: CheckSmall },
    Attention: { large: Attention, small: AttentionSmall },
    Info: { large: Info, small: InfoSmall },
  };

  const displayIconCorrectSize = () => {
    const size = children ? "large" : "small";
    return iconMap[icon]?.[size] || Info;
  };

  const renderTopButton = () =>
    showCloseButton && (
      <CloseIconButton
        className="fdir-alert__close-button"
        small={!children}
        onClick={
          closeButtonOnClick
            ? (e: React.MouseEvent<HTMLButtonElement>) => {
                setVisible(false);
                closeButtonOnClick(e);
              }
            : () => setVisible(false)
        }
      />
    );

  const renderHeader = () =>
    title && (
      <div className="fdir-alert__header">
        <div className="fdir-alert__header-icon">
          {icon && <IconWrapper source={displayIconCorrectSize()} />}
        </div>
        <Typography className="fdir-alert__header-title" tag={titleTag} variant="body">
          {title}
        </Typography>
        {renderTopButton()}
      </div>
    );

  const renderContent = () =>
    children && (
      <div className="fdir-alert__content">
        {children instanceof String ? <Typography> children </Typography> : children}
      </div>
    );

  let ariaLive; // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live
  let ariaRole; // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alert_role
  if ("warning,success,info".split(",").includes(type)) {
    ariaLive = "polite";
    ariaRole = "status";
  } else if (type === "danger") {
    ariaLive = "assertive";
    ariaRole = "alert";
  } else {
    ariaLive = "off";
    ariaRole = "status";
  }

  // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alert_role
  // If not very intrusive, but showing close btn, use 'alertdialog'
  if (type !== "danger" && showCloseButton) {
    ariaRole = "alertdialog";
  }

  const alertAriaProps: Record<string, string> = {
    "aria-live": ariaLive,
    role: ariaRole as string,
    name: `fdir-alert-type-${type}`,
    "aria-label": `Alarm: ${ariaLabel ?? (typeof title === "string" ? title : "")}`,
  };

  if (visible) {
    return (
      <div
        {...alertAriaProps}
        className={clsx("fdir-alert", className, `fdir-alert--${type}`, {
          "fdir-alert--no-content": !children,
        })}
      >
        {renderHeader()}
        {renderContent()}
      </div>
    );
  }
  return null;
};
