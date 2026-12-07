import { Typography } from "@fdir-react/components/data-presentation";

const emptyMessages = {
  nb: {
    body: "Sjekk søkeord og filtre, eller prøv et nytt søk.",
  },
  nn: {
    body: "Sjekk søkeord og filter, eller prøv eit nytt søk.",
  },
};

export const getDefaultEmptyBody = (locale: "nb" | "nn"): React.JSX.Element => {
  const { body } = emptyMessages[locale];

  return (
    <Typography variant="body" tag="p" marginBefore="none">
      {body}
    </Typography>
  );
};
