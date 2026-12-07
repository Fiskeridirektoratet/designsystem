import type { Meta, StoryObj } from "@storybook/react-vite";

import { CallToActionButtonV1 } from "./CallToActionButtonV1";

const meta = {
  title: "Buttons/CallToActionButtonV1",
  component: CallToActionButtonV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35810-13631&m=dev",
    },
    layout: "centered",
  },
} satisfies Meta<typeof CallToActionButtonV1>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Komponenten kommer i fire varianter. <br>
 * <ul>
 * <li><code>Primary</code> brukes som regel når det er én hovedoppgave som skal utføres. Denne skal kun brukes alene.</li>
 * <li><code>Secondary</code> brukes når det er flere handlinger som kan utføres, eller om enkeltoppgaven er mindre viktig.</li>
 * <li><code>Complementary</code> brukes til mindre viktige oppgaver og ofte som motpart til <code>Secondary</code>-varianten.</li>
 * <li><code>Danger</code> brukes i de tilfeller når en handling har omfattende utfall, som ikke kan angres.</li>
 * </ul>
 */

export const Default: Story = {
  args: {
    label: "Knappetekst",
    ariaProps: { "aria-label": "Knappetekst" },
  },
};
