import { Typography } from "@fdir-react/components/data-presentation";

const notFoundMessages = {
  nb: {
    text1:
      "Det kan hende siden er slettet, eller at det er feil i lenken du brukte for å komme hit.",
    text2Part1: "Gå gjerne tilbake til ",
    linkHomeUrl: "/minside/profile/organization/select",
    linkHomeLabel: "forsiden vår",
    text2Part2: " eller kontakt ",
    linkSupportUrl: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    linkSupportLabel: "brukerstøtte",
  },
  nn: {
    text1: "Det kan hende sida er sletta, eller at det er feil i lenkja du brukte for å kome hit.",
    text2Part1: "Gå gjerne tilbake til ",
    linkHomeUrl: "/minside/profile/organization/select",
    linkHomeLabel: "framsida vår",
    text2Part2: " eller kontakt ",
    linkSupportUrl: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    linkSupportLabel: "brukarstøtte",
  },
};

export const getDefaultNotFoundBody = (locale: "nb" | "nn"): React.JSX.Element => {
  const {
    text1,
    text2Part1,
    linkHomeUrl,
    linkHomeLabel,
    text2Part2,
    linkSupportUrl,
    linkSupportLabel,
  } = notFoundMessages[locale];

  return (
    <>
      <Typography variant="body" tag="p" marginBefore="none">
        {text1}
      </Typography>
      <Typography variant="body" tag="p" marginBefore="none" marginAfter="none">
        {text2Part1}
        <a href={linkHomeUrl}>{linkHomeLabel}</a>
        {text2Part2}
        <a href={linkSupportUrl} target="_blank" rel="noopener noreferrer">
          {linkSupportLabel}
        </a>
        .
      </Typography>
    </>
  );
};
