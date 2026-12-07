import { Typography } from "@fdir-react/components/data-presentation";

const forbiddenMessages = {
  nb: {
    text: "For å se informasjon eller sende inn skjema for en bedrift, må du ha fått tildelt riktig rolle eller rettighet i Altinn.",
    linkUrl: "https://www.fiskeridir.no/Min-side",
    linkLabel: "Slik får du tilgang til tjenester på Min side",
  },
  nn: {
    text: "For å sjå informasjon eller sende inn skjema for ei bedrift, må du ha fått tildelt rett rolle eller rettigheit i Altinn.",
    linkUrl: "https://www.fiskeridir.no/Min-side",
    linkLabel: "Slik får du tilgang til tenester på Min side",
  },
};

export const getDefaultForbiddenBody = (locale: "nb" | "nn"): React.JSX.Element => {
  const { text, linkUrl, linkLabel } = forbiddenMessages[locale];

  return (
    <>
      <Typography variant="body" tag="p" marginBefore="none">
        {text}
      </Typography>
      <Typography variant="body" tag="p" marginBefore="none" marginAfter="none">
        <a href={linkUrl} target="_blank" rel="noopener noreferrer">
          {linkLabel}
        </a>
      </Typography>
    </>
  );
};
