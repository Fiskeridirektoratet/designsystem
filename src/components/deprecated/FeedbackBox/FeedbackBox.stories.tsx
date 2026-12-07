import type { Meta, StoryObj } from "@storybook/react-vite";

import { FeedbackBox } from "./FeedbackBox";

/**
 * Denne komponenten er utdatert. Bruk `Alert`-komponenten i stedet.
 */
const meta = {
  title: "Deprecated/FeedbackBox",
  component: FeedbackBox,
  tags: ["deprecated"],
} as Meta<typeof FeedbackBox>;

export default meta;

type Story = StoryObj<typeof FeedbackBox>;

export const Default: Story = {
  args: {
    name: "Navn",
    text: "Dette er innhold.",
  },
};
