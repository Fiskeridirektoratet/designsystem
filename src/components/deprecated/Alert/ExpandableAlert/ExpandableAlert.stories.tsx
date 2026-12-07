import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExpandableAlert } from "./ExpandableAlert";

/**
 * Denne komponenten er utdatert. Bruk `Alert`-komponenten i stedet.
 */
const meta = {
  title: "Deprecated/ExpandableAlert",
  component: ExpandableAlert,
  tags: ["deprecated"],
} satisfies Meta<typeof ExpandableAlert>;

export default meta;

type Story = StoryObj<typeof ExpandableAlert>;

export const Default: Story = {
  args: {
    title: "Tittel",
    children: "Dette er innhold.",
  },
};
