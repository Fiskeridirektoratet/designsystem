import type { MouseEventHandler, ReactElement, ReactNode } from "react";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types.ts";

import { IconWrapper } from "@fdir-react/components/assets";
import { TwoWaves, OneWave } from "@fdir-react/components/assets/graphics/Waves.tsx";
import { ArrowRight, ArrowRightSmall } from "@fdir-react/components/assets/icons/base";
import { Typography } from "@fdir-react/components/data-presentation";
import { WaveLoader } from "@fdir-react/components/feedback";
import clsx from "clsx";

export type NavigationCardAnchorCallback = (
  children: ReactNode,
  className: string,
  id?: string,
  ariaProps?: { "aria-label": string },
) => ReactElement;

export interface NavigationCardProps {
  /** Klassenavn. */
  className?: string;
  /** Href verdi om NavigationCard representerer en link. */
  href?: string | NavigationCardAnchorCallback;
  /** NavigationCard id. */
  id?: string;
  /** Deskriptiv tekst for NavigationCard. */
  label: string;
  /** Blir kalt når knappen blir presset. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Aria Props for merkelapp. */
  ariaProps?: { "aria-label": string };
  /** isLoading vil vise laster på NavigationCard i stedet for merkelapp. */
  isLoading?: boolean;
  /** Forklarende tekst liggende under label ikke tilpasset mobil */
  text?: string;
  /** Ikon. Vises bare på stor skjerm. */
  icon?: (props: BaseIconProps<string>) => React.JSX.Element;
}

/**
 * <h2>Retningslinjer for knappekort</h2>
 * Disse kortene brukes primært til snarveier og lenker til relatert innhold. De er designet med hensyn til korte lenketekster.
 * På store skjermer skal disse vises i to kolonner.
 * På mindre skjermer skal mobilversjonen av kortet brukes og kun listes i én kolonne.
 *
 * Eksempel: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=36215-32052&t=pk2wxVHfYcHTfbJ1-4
 */
export const NavigationCard = ({
  className,
  href,
  id,
  label,
  onClick,
  ariaProps,
  isLoading,
  text,
  icon,
}: NavigationCardProps): ReactElement => {
  const classes = clsx("fdir-navigation-card", className, {
    "disable-loader-hover-focus": isLoading,
  });

  const content = (
    <div className="fdir-navigation-card__content-container">
      <div className="fdir-navigation-card__label-container">
        {icon && <IconWrapper className="fdir-navigation-card__icon" source={icon} />}
        <Typography tag="span" variant="h4">
          {label}
        </Typography>
        <ArrowRight primaryColor="#14406B" className="fdir-navigation-card__arrow--big" />
        <ArrowRightSmall primaryColor="#14406B" className="fdir-navigation-card__arrow--small" />
      </div>
      {text ? (
        <Typography
          className="fdir-navigation-card__text"
          variant="body"
          marginBefore="none"
          marginAfter="none"
        >
          {text}
        </Typography>
      ) : undefined}

      <div className="fdir-navigation-card__waves">
        <div className="fdir-navigation-card__waves--big">
          <TwoWaves svgId={`${label}-bolger`} />
        </div>
        <div className="fdir-navigation-card__waves--small">
          <OneWave svgId={`${label}-bolge`} />
        </div>
      </div>
    </div>
  );

  const inner = isLoading ? <WaveLoader className="fdir-navigation-card-loader" /> : content;

  if (href) {
    if (typeof href === "string") {
      return (
        <a id={id} className={classes} href={!isLoading ? href : undefined} {...ariaProps}>
          {inner}
        </a>
      );
    }

    return href(inner, classes, id, ariaProps);
  }

  return (
    <button id={id} className={classes} onClick={onClick} {...ariaProps}>
      {inner}
    </button>
  );
};
