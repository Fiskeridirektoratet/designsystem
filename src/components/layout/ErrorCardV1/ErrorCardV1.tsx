import type { MouseEventHandler } from "react";

import { ThreeWaves } from "@fdir-react/components/assets/graphics/Waves";
import { GenericError } from "@fdir-react/components/assets/illustrations/GenericError";
import { CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";

export interface ErrorCardV1Props {
  /**
   * Språk for feilmelding.
   * @default 'nb' – bør settes eksplisitt ved bruk av standard tittel eller innhold.
   */
  locale?: string;
  /** Overskriver hva som skjer når en trykker på "Prøv igjen" knappen. Ved default reloader knappen siden. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const resolveLocale = (locale: string): "nb" | "nn" => (locale === "nn" ? "nn" : "nb");

const errorContent = {
  nb: {
    title: "Beklager, noe gikk galt",
    text: "Prøv å oppdatere siden, eller vent i et par minutter og prøv igjen.",
    text2: "Om feilen vedvarer kan du kontakte ",
    linkUrl: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    linkLabel: "brukerstøtte",
  },
  nn: {
    title: "Beklagar, noko gjekk gale",
    text: "Prøv å oppdatere sida, eller vent eit par minutt og prøv igjen.",
    text2: "Om feilen held fram kan du kontakta ",
    linkUrl: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    linkLabel: "brukarstøtte",
  },
};

const handleOnClick = (
  event: React.MouseEvent<HTMLButtonElement>,
  onClick?: MouseEventHandler<HTMLButtonElement>,
): void => {
  if (onClick) {
    onClick(event);
  } else {
    window.location.reload();
  }
};

/**
 * Figma-lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=47277-20884&m=dev
 *
 * Denne komponenten blir brukt til å vise en feil har oppstått inne på en side, og ikke hele siden i seg selv. Eksempel en mislykker å vise en tab.
 */

export const ErrorCardV1 = ({ onClick, locale = "nb" }: ErrorCardV1Props): React.JSX.Element => {
  const resolvedLocale = resolveLocale(locale);

  const errorCardV1Content = errorContent[resolvedLocale];
  const { title, text, text2, linkUrl, linkLabel } = errorCardV1Content;

  return (
    <div className="fdir-error-cardV1">
      <div className="fdir-error-cardV1__content">
        <div className="fdir-error-cardV1__text-image-container">
          <div className="fdir-error-cardV1__text-container">
            <div className="fdir-error-cardV1__title">{title}</div>
            <div className="fdir-error-cardV1__body">
              <Typography variant="body" tag="p" marginBefore="none">
                {text} {text2}
                <a href={linkUrl} target="_blank" rel="noopener noreferrer">
                  {linkLabel}
                </a>
                .
              </Typography>
            </div>
          </div>
          <GenericError className="fdir-error-cardV1__illustration" />
        </div>
        <div className="fdir-error-cardV1__button">
          <CallToActionButtonV1
            onClick={(e) => handleOnClick(e, onClick)}
            variant="secondary"
            label="Prøv på nytt"
          />
        </div>
      </div>
      <div className="fdir-error-cardV1__waves">
        <ThreeWaves svgId="errorCardV1-bottom-waves" />
      </div>
    </div>
  );
};
