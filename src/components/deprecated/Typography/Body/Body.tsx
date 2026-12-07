import clsx from "clsx";

import type { BaseTypographyProps } from "../../../data-presentation/Typography/TypographyTypes";

export interface BodyProps extends BaseTypographyProps {
  isBold?: boolean;
  isInline?: boolean;
  isCentered?: boolean;
  isItalic?: boolean;
  isStrikeThrough?: boolean;
  noMargin?: boolean;
}

/**
 * @deprecated
 * @use Typography component instead
 *
 * Brukes til innholdstekster; brødtekst, tabeller ol. Body brukes i Bold der det er nødvendig å utheve ord eller settninger. Brødtekst begrenses til 7 kolonner på desktop.
 * Visning for lenker i innholdstekster har underline og annen farge for å skille seg ut.
 * Det er forskjellig linjehøyde på desktop og mobil.
 */
export const Body = (props: BodyProps) => {
  const { children, className, isBold, isInline, isCentered, isItalic, isStrikeThrough, noMargin } =
    props;

  return (
    <p
      className={clsx(
        "fdir-body",
        {
          "fdir-body--bold": isBold,
          "fdir-body--inline": isInline,
          "fdir-body--no-margin": noMargin,
          "fdir-body--centered": isCentered,
          "fdir-body--italic": isItalic,
          "fdir-body--strike-through": isStrikeThrough,
        },
        className,
      )}
    >
      {children}
    </p>
  );
};
