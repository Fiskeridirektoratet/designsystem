import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { WaveLoader } from "@fdir-react/components/feedback";
import { ExternalLink } from "@fdir-react/icons";
import clsx from "clsx";

export type CallToActionButtonV1Variant = "primary" | "secondary" | "complementary" | "danger";

export type CallToActionButtonAnchorCallback = (
  children: ReactNode,
  className: string,
  id?: string,
) => ReactElement;

export interface CallToActionButtonProps {
  /** Klassenavn for egendefinert CSS */
  className?: string;
  /** Skal knappen disables */
  disabled?: boolean;
  /** Href verdi hvis knappen er en link */
  href?: string | CallToActionButtonAnchorCallback;
  /** id */
  id?: string;
  /** Knappetekst */
  label: ReactNode;
  /** Handling når knappen aktiveres */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /**
   * Knappetype:
   *
   * `button - krever onClick`
   * `submit - Submit skjema`
   * `reset - Reset skjema`
   */
  type?: "button" | "submit" | "reset";
  /** Knappevariant */
  variant?: CallToActionButtonV1Variant;
  /** Vis ikon for eksternt lenkemål
   * @deprecated Bruk Button for knapper med ikon
   * */
  external?: boolean;
  /** Aria egenskaper for knappetekst */
  ariaProps?: { "aria-label": string } | { "aria-label": string; "aria-describedby": string };
  /** Vis loader i stedet for knappetekst */
  isLoading?: boolean;
}

/**
 * ###Retningslinjer for Call-to-Action Button
 *
 * Brukes for å trekke oppmerksomhet til viktige handlinger. Hold knappeteksten så kort som mulig, den skal
 * aldri bryte over flere linjer. Den må inneholde handlingsord som tydelig forklarer hva knappen gjør. Det
 * første ordet på knappen bør være et verb. Skrive gjerne <i>Send en klage</i> heller enn <i>klageinnlevering</i>.
 */

export const CallToActionButtonV1 = ({
  className,
  disabled,
  href,
  id,
  label,
  onClick,
  type = "button",
  variant = "primary",
  external = false,
  ariaProps,
  isLoading,
}: CallToActionButtonProps): ReactElement => {
  const classes = clsx(
    "fdir-call-to-action-button-v1",
    `fdir-call-to-action-button-v1--${variant}`,
    { "fdir-call-to-action-button-v1--disabled": disabled || isLoading },
    className,
  );

  const externalIcon = external ? (
    <IconWrapper source={ExternalLink} className="fdir-call-to-action-button-v1__icon" />
  ) : null;

  const content = (
    <>
      <span
        className={
          isLoading
            ? "fdir-call-to-action-button-v1__label-loading"
            : "fdir-call-to-action-button-v1__label"
        }
      >
        {label}
      </span>
      {externalIcon}
      <WaveLoader
        className={
          isLoading
            ? "fdir-call-to-action-button-v1__loader-loading"
            : "fdir-call-to-action-button-v1__loader"
        }
      />
    </>
  );

  if (href) {
    if (typeof href === "string") {
      return (
        <a id={id} className={classes} href={!disabled && !isLoading ? href : undefined}>
          {content}
        </a>
      );
    }

    if (!disabled && !isLoading) {
      return href(content, classes, id);
    }
  }

  return (
    <button
      id={id}
      className={classes}
      disabled={disabled || isLoading}
      onClick={onClick}
      type={type}
      {...ariaProps}
    >
      {content}
    </button>
  );
};
