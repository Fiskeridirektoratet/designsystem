import type { ReactNode } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import clsx from "clsx";

import { getDefaultEmptyBody } from "./defaultErrorBodies/getDefaultEmptyBody";
import { getDefaultForbiddenBody } from "./defaultErrorBodies/getDefaultForbiddenBody";
import { getDefaultGenericBody } from "./defaultErrorBodies/getDefaultGenericBody";
import { getDefaultNotFoundBody } from "./defaultErrorBodies/getDefaultNotFoundBody";
import { EmptyFishbowlGraphic } from "./Icons/EmptyFishbowlGraphic";
import { ForbiddenIcon } from "./Icons/ForbiddenIcon";
import { GenericErrorIcon } from "./Icons/GenericErrorIcon";
import { NotFoundIcon } from "./Icons/NotFoundIcon";

export type ErrorVariant = "generic" | "forbidden" | "notFound" | "empty";

export interface ErrorPageProps {
  /** HTTP-feilkode som bestemmer standard ikon, tittel og innhold. */
  code: number;
  /**
   * Språk for standard feilmelding (brukes hvis tittel eller innhold ikke er satt).
   * @default 'nb' – bør settes eksplisitt ved bruk av standard tittel eller innhold.
   */
  locale?: string;
  /** Overstyr standard ikon som bestemmes av code. */
  messageIcon?: ErrorVariant;
  /** Overstyr standard tittel som bestemmes av code. */
  messageTitle?: string;
  /** Overstyr standard innhold som bestemmes av code. */
  messageBody?: ReactNode;
}

const resolveLocale = (locale: string): "nb" | "nn" => (locale === "nn" ? "nn" : "nb");

const errorVariantByCode: { codeList: number[]; variant: ErrorVariant }[] = [
  { codeList: [401, 403], variant: "forbidden" },
  { codeList: [404, 410], variant: "notFound" },
  { codeList: [200], variant: "empty" },
];

const errorIconByVariant = {
  generic: <GenericErrorIcon />,
  forbidden: <ForbiddenIcon />,
  notFound: <NotFoundIcon />,
  empty: <EmptyFishbowlGraphic />,
};

const defaultErrorContent = {
  generic: {
    nb: { title: "Beklager, noe gikk galt", body: getDefaultGenericBody("nb") },
    nn: { title: "Beklagar, noko gjekk gale", body: getDefaultGenericBody("nn") },
  },
  forbidden: {
    nb: { title: "Du har ikke tilgang", body: getDefaultForbiddenBody("nb") },
    nn: { title: "Du har ikkje tilgang", body: getDefaultForbiddenBody("nn") },
  },
  notFound: {
    nb: {
      title: "Oj, vi finner ikke siden du leter etter",
      body: getDefaultNotFoundBody("nb"),
    },
    nn: {
      title: "Oj, vi finn ikkje sida du leitar etter",
      body: getDefaultNotFoundBody("nn"),
    },
  },
  empty: {
    nb: { title: "Ingen resultat", body: getDefaultEmptyBody("nb") },
    nn: { title: "Ingen resultat", body: getDefaultEmptyBody("nn") },
  },
};

/**
 * Denne komponenten inneholder standardiserte feilsider for de vanligste feilsituasjonene.
 * Ved behov kan komponentens innhold overstyres ved å sende inn egendefinert innhold.
 * For bistand med tekstlig utforming, ta kontakt med kommunikasjonsavdelingen.
 */
export const ErrorPage = ({
  code,
  locale = "nb",
  messageIcon,
  messageTitle,
  messageBody,
}: ErrorPageProps): React.JSX.Element => {
  const { variant } = errorVariantByCode.find((entry) => entry.codeList.includes(code)) || {
    variant: "generic",
  };

  const resolvedLocale = resolveLocale(locale);
  const legalIconVariant = messageIcon && errorIconByVariant[messageIcon] ? messageIcon : variant;

  const errorIcon = errorIconByVariant[legalIconVariant];
  const defaultErrorPageContent = defaultErrorContent[variant][resolvedLocale];

  return (
    <div className={clsx("fdir-error-page", `fdir-error-page--${legalIconVariant}`)}>
      <div className="fdir-error-page__container">
        {errorIcon}
        <Typography
          className="fdir-error-page__title"
          variant="h1"
          tag="h1"
          marginBefore="xx-large"
          marginAfter="small"
        >
          {messageTitle || defaultErrorPageContent.title}
        </Typography>
        <div className="fdir-error-page__body">{messageBody || defaultErrorPageContent.body}</div>
      </div>
    </div>
  );
};
