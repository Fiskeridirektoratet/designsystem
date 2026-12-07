import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonV1 } from "./ButtonV1";

const meta = {
  title: "Buttons/ButtonV1",
  component: ButtonV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35810-13086&m=dev",
    },
    layout: "centered",
  },
} satisfies Meta<typeof ButtonV1>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Button brukes som regel når det skal tilbys enkelte eller flere valg innenfor større komponenter.
 * I tillegg til standard kan knappen også brukes uten ramme ved å sette <code>ghost</code> til sann.
 * Mørkmodus er støttet ved å sette <code>darkMode</code>. Kan kombineres med <code>ghost</code>.
 */
export const Default: Story = {
  args: {
    label: "Knappetekst",
    ariaProps: { "aria-label": "Knappetekst" },
  },
};
