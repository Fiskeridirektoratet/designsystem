import { type ReactNode, useContext } from "react";

import type { Meta } from "@storybook/react-vite";

import { AttentionSmall } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import {
  SnackbarWrapper,
  type WrappedSnackbarProps,
  SnackbarContext,
} from "@fdir-react/components/feedback";

import { Snackbar, type SnackbarProps } from "./Snackbar";

export default {
  title: "Feedback/Snackbar",
  component: Snackbar,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20123-7812&mode=design&t=3M28hvBjWKaFHDFS-4",
    },
  },
} satisfies Meta<typeof Snackbar>;

export const Default = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=26733-13345&node-type=symbol&m=dev",
    },
  },
  args: {
    icon: "CheckSmall",
    text: "Skjema er sendt inn",
    type: "success",
    useAnimation: false,
  },
  render: (args: SnackbarProps) => <Snackbar {...args} />,
};

const DummyContent = ({ showCloseButton }: WrappedSnackbarProps): ReactNode => {
  const showSnackbarMessage = useContext(SnackbarContext);
  const onClick = () =>
    showSnackbarMessage({
      showCloseButton,
      text: "Positiv tilbakemelding på utført handling",
      icon: "CheckSmall",
      type: "success",
    });

  return (
    <>
      <Typography variant="h1">Hele siden, som kan vise snackbar ting</Typography>
      <Typography variant="h2">Underoverskriften gjør strukturen mer realistisk</Typography>
      <ButtonV1 label="Vis snackbar" icon={AttentionSmall} negative onClick={onClick} />
      <br />
      <Typography variant="body">
        Det her er her mest for å få litt høyde sånn at det er plass til noen snackbars over
        hverandre.
      </Typography>
      <br />
      <Typography variant="h3">Bruk av Lorem og Ipsum</Typography>
      <Typography variant="body">
        Lorem ipsum dolor sit amet og andre ting som står på latin er vanlig å bruke som innhold når
        selve innholdet ikke er så viktig som å emulere struktur.
      </Typography>
      <Typography variant="body">
        Cogito ergo sum; ipso facto quid pro quo. Vini, vidi, vici. Contentum manificarum maximus
        gelato, Vingardium Leviosa.
      </Typography>
      <Typography variant="body">Levitas scrollbar Malleus Maleficarum.</Typography>
      <br />
      <Typography variant="body">Levitas scrollbar Malleus Maleficarum.</Typography>
    </>
  );
};

export const Wrapper = {
  component: SnackbarWrapper,
  render: (args: WrappedSnackbarProps) => (
    <SnackbarWrapper>
      <DummyContent {...args} />
    </SnackbarWrapper>
  ),
};
