import type { MouseEventHandler, ReactElement } from "react";
import { useEffect, useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { CloseIconButton } from "@fdir-react/components/buttons/CloseIconButton/CloseIconButton";
import { AttentionSmall, CheckSmall } from "@fdir-react/icons";
import clsx from "clsx";

export interface SnackbarProps {
  /** Valg for å kunne legge på flere css klasser */
  className?: string;
  /** Streng verdi som bestemmer hva innholdet til snackbar er */
  text: string;
  /** Valgfri funksjon som utføres når lukkeknappen trykkes. */
  closeButtonOnClick?: MouseEventHandler<HTMLButtonElement>;
  /** Valgfri boolsk verdi som bestemmer om lukkeknappen skal vises */
  showCloseButton?: boolean;
  /** Valg mellom å vise 'CheckSmall' eller 'AttentionSmall' ikon */
  icon: "CheckSmall" | "AttentionSmall";
  /** Valg mellom å vise 'fail' eller 'success' styling. */
  type: "fail" | "success";
  /** Valg om man vil animere når snackbaren dukker opp og forsvinner. */
  useAnimation?: boolean;
  /** Valgfri callback funksjon som kalles når snackbaren forsvinner. */
  onClose?: () => void;
}

// replaced single closeTimeout reference with Record to avoid conflicts in cases with multiple snackbars where an
// earlier snackbar is closed manually. This caused clearTimeout to be called on the timeout for the latest snackbar.
const closeTimeouts: Record<number, ReturnType<typeof setTimeout>> = {};

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=36307-7141&node-type=section&m=dev
 *
 * Retningslinjer for Snackbar
 * Disse dukker opp automatisk, og bør være for ikke-kritisk informasjon, altså informasjon som ikke er vesentlig for bruker å konsumere, derav den mer diskre fremvisningen.
 * Kan X-es ut, men forsvinner også av seg selv etter 5 sekunder.Dersom det som vises en feilmelding vil vi kreve at den manuelt X-es ut av bruker - altså vil den vises helt til bruker fjerner den manuelt.
 * For dette elementet viderefører vi stilingen til `Alert`.
 * Tekstfeltet for for disse meldingene skal være korte og konkrete.
 */

export const Snackbar = (props: SnackbarProps): ReactElement => {
  const {
    closeButtonOnClick,
    showCloseButton,
    icon,
    type,
    className,
    text,
    useAnimation,
    onClose,
  } = props;

  const [id] = useState(Math.random());
  const [animateVisible, setAnimateVisible] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const close = () => {
    clearTimeout(closeTimeouts[id]);
    setAnimateVisible(false);
    setTimeout(() => {
      setVisible(false);
    }, 500);
    onClose?.();
  };

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    if (type === "fail") {
      return;
    }
    if (timeExpired && !hovering) {
      close();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, timeExpired, hovering]);

  useEffect(() => {
    if (!useAnimation || !visible) {
      return;
    }
    setTimeout(() => {
      setAnimateVisible(true);
    }, 10);
    if (type !== "fail") {
      closeTimeouts[id] = setTimeout(() => {
        setTimeExpired(true);
      }, 5000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const renderIcon = () => (
    <div className={clsx("fdir-snackbar__icon-wrapper", `fdir-snackbar__icon-wrapper--${type}`)}>
      <IconWrapper source={icon === "CheckSmall" ? CheckSmall : AttentionSmall} />
    </div>
  );

  const renderClosebutton = () =>
    showCloseButton && (
      <CloseIconButton
        className="fdir-snackbar__close-btn"
        small
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          closeButtonOnClick?.(e);
          if (useAnimation) {
            close();
          }
        }}
      />
    );

  const renderContent = () => text && <div className="fdir-snackbar__content">{text}</div>;

  let ariaLive; // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live
  let ariaRole; // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alert_role
  if (type === "fail") {
    ariaLive = "assertive";
    ariaRole = "alert";
  } else {
    ariaLive = "polite";
    ariaRole = "status";
  }

  // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alert_role
  // If not very intrusive, but showing close btn, use 'alertdialog'
  if (type !== "fail" && showCloseButton) {
    ariaRole = "alertdialog";
  }

  const snackAriaProps: Record<string, string> = {
    "aria-live": ariaLive,
    role: ariaRole as string,
    name: `fdir-snackbar-type-${type}`,
    "aria-label": `Beskjed: ${text}`,
  };

  if (!visible) {
    return <></>;
  }

  return (
    <div
      className={className}
      {...snackAriaProps}
      onMouseEnter={() => {
        setHovering(true);
      }}
      onMouseLeave={() => {
        setHovering(false);
      }}
    >
      <div
        className={clsx("fdir-snackbar__container", `fdir-snackbar__container--${type}`, {
          visible: !useAnimation || animateVisible,
        })}
      >
        {renderIcon()}
        {renderContent()}
        {renderClosebutton()}
      </div>
    </div>
  );
};
