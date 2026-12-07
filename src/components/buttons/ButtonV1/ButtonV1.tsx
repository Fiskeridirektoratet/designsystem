import type { ReactElement, MouseEventHandler, FocusEventHandler, ReactNode } from "react";
import React, { useRef } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { WaveLoader } from "@fdir-react/components/feedback";
import clsx from "clsx";

interface LabelProps {
  /** Hold knappeteksten så kort som mulig. */
  label: string;
  /** Skal knappen ha et ikon? Husk å bruke small varianten av ikon */
  icon?: (props: BaseIconProps<string>) => React.JSX.Element;
}

interface IconProps {
  /** Skal knappen ha et ikon? Husk å bruke small varianten av ikon */
  icon: (props: BaseIconProps<string>) => React.JSX.Element;
  /** Hold knappeteksten så kort som mulig. */
  label?: string;
}

/**
 * Callback for bruk av f.eks react-router `Link`.
 */
export type ButtonV1AnchorCallback = (
  children: ReactNode,
  className: string,
  id?: string,
  onClick?: MouseEventHandler<HTMLAnchorElement>,
  onMouseEnter?: MouseEventHandler<HTMLAnchorElement>,
  onFocus?: FocusEventHandler<HTMLAnchorElement>,
  download?: string,
  target?: string,
  rel?: string,
) => ReactElement;

export type ButtonV1Props = (LabelProps | IconProps) & {
  /** Aria Props for label */
  ariaProps?: { "aria-label": string } | { "aria-label": string; "aria-describedby": string };
  /** Classname for å overstyre css */
  className?: string;
  /** Skal knappen bruke dark styling? */
  darkMode?: boolean;
  /** Knappetype:
   * button - krever onClick
   * submit - Submit skjema
   * reset - Reset skjema
   */
  type?: "button" | "submit" | "reset";
  /** Skal knappen bruke disabled styling? */
  disabled?: boolean;
  /** Skal knappen bruke ghost styling (ingen border)? */
  ghost?: boolean;
  /** Href verdi hvis knappen er en link */
  href?: string | ButtonV1AnchorCallback;
  /** Skal urlen åpnes i ny fane? Default: false */
  openInNewTab?: boolean;
  /** Download verdi hvis knappen er en link */
  download?: string;
  /** Hvilken side skal ikonet være på? Default: venstre */
  iconLeft?: boolean;
  /** Button id. */
  id?: string;
  /** Viser loader i stedet for tekst */
  isLoading?: boolean;
  /** Viser knapp som nedtrykt */
  isActive?: boolean;
  /** Angir rød ramme for å advare mot en handling. */
  negative?: boolean;
  /** Kalles når button/link blir klikket. */
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Kalles når musen går over knappen */
  onMouseEnter?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** Kalles når knappen får fokus */
  onFocus?: FocusEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

/**
 * <h2>Retningslinjer for Button
 *
 * Button brukes når det er flere valg. Hold knappeteksten så kort som mulig.
 * Den må inneholde handlingsord som tydelig forklarer hva knappen gjør.
 * Det første ordet på knappen bør være et verb. Skrive gjerne <i>Send en klage</i> heller enn <i>klageinnlevering</i>.
 *
 * Button brukes som regel når det skal tilbys enkelte eller flere valg innenfor større komponenter.
 * Denne knappen kan benyttes med eller uten ikon, og med ikonet på enten høyre eller venstre side.
 * Denne knappen kommer også i en variant uten ramme, som ofte brukes i lister og (under)menyer.
 * Brukes knappen med ikon skal ikonet alltid vises i størrelsen <b>small</b>. Den skal aldri brukes med to ikoner.
 *
 * Knapper skal aldri strekkes i høyden når knappeteksten er på en linje. Knappetekst bør så godt det lar seg gjøre unngå å bryte over flere linjer.
 */

export const ButtonV1 = ({
  ariaProps,
  className,
  darkMode = false,
  type,
  disabled,
  ghost,
  href,
  openInNewTab,
  download,
  icon,
  iconLeft = true,
  id,
  isLoading,
  isActive,
  label,
  negative,
  onClick,
  onMouseEnter,
  onFocus,
}: ButtonV1Props): ReactElement => {
  const classes = clsx(
    "fdir-button-v1",
    { "fdir-button-v1--disabled": disabled || isLoading },

    { "fdir-button-v1--no-label": !label },
    { "fdir-button-v1--ghost": ghost },
    { "fdir-button-v1--dark": darkMode },
    { "fdir-button-v1--light": !darkMode },
    { "fdir-button-v1--negative": negative },
    { active: isActive },
    className,
  );

  const iconClasses = clsx(
    { "fdir-button-v1--icon-placement-left": icon && iconLeft },
    { "fdir-button-v1--icon-placement-right": icon && !iconLeft },
    { "fdir-button-v1--icon": !isLoading },
    { "fdir-button-v1--icon-loading": isLoading },
  );
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement, MouseEvent>,
  ) => {
    if (onClick) {
      onClick(event);
    }
    if (btnRef.current) {
      btnRef.current.blur();
    }
  };

  const content = (
    <>
      {label && (
        <span className={isLoading ? "fdir-button-v1--label-loading" : "fdir-button-v1--label"}>
          {label}
        </span>
      )}
      {icon && (
        <span className={iconClasses}>
          <IconWrapper
            source={icon}
            variant={(() => {
              if (darkMode) {
                return disabled ? "disabled-dark" : "dark";
              } else {
                return disabled ? "disabled-light" : "light";
              }
            })()}
          />
        </span>
      )}
      <WaveLoader
        className={isLoading ? "fdir-button-v1__loader-loading" : "fdir-button-v1__loader"}
      />
    </>
  );

  if (href) {
    if (typeof href === "string") {
      return (
        <a
          id={id}
          className={classes}
          href={!disabled && !isLoading ? href : undefined}
          download={download}
          target={openInNewTab ? "_blank" : undefined}
          onClick={!disabled ? handleClick : undefined}
          rel={openInNewTab ? "noopener noreferrer nofollow" : undefined}
          onMouseEnter={!disabled ? onMouseEnter : undefined}
          onFocus={!disabled ? onFocus : undefined}
          {...ariaProps}
        >
          {content}
        </a>
      );
    }

    if (!disabled && !isLoading) {
      return href(
        content,
        classes,
        id,
        handleClick,
        onMouseEnter,
        onFocus,
        download,
        openInNewTab ? "_blank" : undefined,
        openInNewTab ? "noopener noreferrer nofollow" : undefined,
      );
    }
  }

  return (
    <button
      id={id}
      className={classes}
      disabled={disabled || isLoading}
      ref={btnRef}
      onClick={!disabled ? handleClick : undefined}
      onMouseEnter={!disabled ? onMouseEnter : undefined}
      onFocus={!disabled ? onFocus : undefined}
      type={type}
      {...ariaProps}
    >
      {content}
    </button>
  );
};
