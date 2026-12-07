import type { Meta, StoryObj } from "@storybook/react-vite";

import { action } from "storybook/actions";

import { PrimaryButton } from "./PrimaryButton";

/**
 * `PrimaryButton` (og dens derivater) vil bli erstattet av den kommende
 * `CallToActionButtonV1`-komponenten.
 *
 * Primærknapp brukes for å trekke oppmerksomhet til viktige handlinger
 *
 * Hold knappeteksten så kort som mulig. Den må inneholde handlingsord som tydelig forklarer hva knappen gjør. Det første ordet på knappen bør være et verb. Skrive gjerne Send en klage heller enn klageinnlevering.Primærstil brukes som regel når det er én hovedoppgave som skal utføres. Denne skal kun brukes alene.Sekundærstil brukes når det er flere handlinger som kan utføres, eller om enkeltoppgaven er mindre viktig.Komplimentærstil brukes til mindre viktige oppgaver og ofte som motpart til sekundærknappen.Advarsel brukes i de tilfeller når en handling har omfattende utfall, som ikke kan angres.
 * Inaktive knapper brukes når det mangler opplysninger for å utføre en handling.
 */
const meta = {
  title: "Deprecated/Primary button",
  component: PrimaryButton,
  argTypes: {
    variant: {
      options: ["primary", "secondary", "complementary", "danger"],
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=7512%3A3&t=srzL8QF14rX4Cs3R-4",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof PrimaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Brukes for å utføre en handling, og når det kan utføres flere handlinger på samme side.
 */
export const SecondaryActionButton: Story = {
  args: {
    variant: "secondary",
    label: "Aktiver bedrift",
    disabled: false,
    external: false,
    ariaProps: { "aria-label": "An Aria label" },
    onClick: action("onClick"),
  },
};

/**
 * Brukes til den viktigste handlingen på siden, f.eks. "Neste eller "Send inn".
 * Bruk kun én knapp per side.
 */
export const PrimaryButtonButton: Story = {
  args: {
    id: "button-primary",
    variant: "primary",
    label: "Send inn",
    onClick: action("onClick"),
    disabled: false,
  },
};

/**
 * Brukes til mindre viktige handlinger, f.eks. "Les mer" eller "Tilbake" i et skjema.
 */
export const ComplementaryButton: Story = {
  args: {
    id: "button-complementary",
    variant: "complementary",
    label: "Les mer",
    onClick: action("onClick"),
    disabled: false,
  },
};

/**
 * Brukes kun som varselknapp, f.eks. til "Avbryt" hvor alt innhold blir slettet dersom den blir klikket på.
 */
export const DangerButton: Story = {
  args: {
    id: "button-danger",
    variant: "danger",
    label: "Slett alt",
    onClick: action("onClick"),
    disabled: false,
  },
};

/**
 * Knapp har attributtet "isLoading" som kan brukes for å vise at noe skjer i bakgrunnen.

 */
export const IsLoadingButton: Story = {
  args: {
    id: "button-cta",
    variant: "primary",
    label: "Send inn",
    onClick: action("onClick"),
    disabled: false,
    isLoading: true,
  },
};
