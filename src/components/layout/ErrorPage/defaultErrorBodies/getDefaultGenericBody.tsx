import { Typography } from "@fdir-react/components/data-presentation";

const genericMessages = {
  nb: {
    text: "Prøv å oppdatere siden, eller vent i et par minutter og prøv igjen.",
    text2: "Om feilen vedvarer kan du kontakte ",
    linkUrl: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    linkLabel: "brukerstøtte",
  },
  nn: {
    text: "Prøv å oppdatere sida, eller vent eit par minutt og prøv igjen.",
    text2: "Om feilen held fram kan du kontakta ",
    linkUrl: "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    linkLabel: "brukarstøtte",
  },
};

export const getDefaultGenericBody = (locale: "nb" | "nn"): React.JSX.Element => {
  const { text, text2, linkUrl, linkLabel } = genericMessages[locale];

  return (
    <>
      <Typography variant="body" tag="p" marginBefore="none">
        {text}
      </Typography>
      <Typography variant="body" tag="p" marginBefore="none" marginAfter="none">
        {text2}
        <a href={linkUrl} target="_blank" rel="noopener noreferrer">
          {linkLabel}
        </a>
        .
      </Typography>
    </>
  );
};
