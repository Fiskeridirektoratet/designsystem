// oxlint-disable react/jsx-key

import type { ReactElement } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Typography } from "@fdir-react/components/data-presentation";
import { SelectOne } from "@fdir-react/components/inputs/SelectOne";

import { InfoTextPopOver } from "./InfoTextPopOver";

const meta = {
  title: "Deprecated/InfoTextPopOver",
  component: InfoTextPopOver,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=8588%3A495",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof InfoTextPopOver>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    style: { top: "4px" },
    header: "Nyttig info",
    text: [
      "Dette er tilleggsinformasjon som må være tilgjengelig, men ikke er viktig nok til å alltid vises.",
      "Hvis man trenger informasjonen så trykker man forhåpentligvis på spørsmålstegnet for å finne den.",
      <h4>Om kritisk info:</h4>,
      `Hvis informasjonen er kritisk, og inneholder ting brukeren ikke nødvendigvis er klar over at de trenger å vite,
           bør det kanskje heller brukes en infoboks.`,
    ],
  },
};

export const InfoTextButton: Story = {
  args: {
    text: [],
  },
  render: (): ReactElement => (
    <div style={{ maxWidth: "500px" }}>
      <InfoTextPopOver
        style={{ top: "4px" }}
        header="Nyttig info"
        text={[
          "Dette er tilleggsinformasjon som må være tilgjengelig, men ikke er viktig nok til å alltid vises.",
          "Hvis man trenger informasjonen så trykker man forhåpentligvis på spørsmålstegnet for å finne den.",
          <h4>Om kritisk info:</h4>,
          `Hvis informasjonen er kritisk, og inneholder ting brukeren ikke nødvendigvis er klar over at de trenger å vite,
           bør det kanskje heller brukes en infoboks.`,
        ]}
      />
      <div style={{ marginRight: "2rem" }}>
        <Typography tag="h3" variant="h3">
          Er det nytting info tilgjengelig?
        </Typography>
      </div>
      <SelectOne
        name="Placeholder seksjon 1"
        options={[
          { value: "1", label: "Ja" },
          { value: "2", label: "Nei" },
        ]}
      />
      <InfoTextPopOver
        style={{ top: "24px" }}
        header="Unyttig info"
        text={[
          "Denne popoveren er her kun for å ikke være i konflikt med den forrige.",
          "Innholdet er ikke viktig, det handler kun om knappen du trykket på for å åpne denne tekstboksen",
          "Det var et helt bortkastet knappetrykk, men et du aldri vil få tilbake.",
        ]}
      />
      <div style={{ marginRight: "2rem" }}>
        <Typography tag="h3" variant="h3">
          Er denne infoknappen forran den andre info tekst popover boksen?
        </Typography>
      </div>
      <SelectOne
        name="Placeholder seksjon 2"
        options={[
          { value: "1", label: "Ja" },
          { value: "2", label: "Nei" },
        ]}
      />
    </div>
  ),
};
