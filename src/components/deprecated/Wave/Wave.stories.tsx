import type { Meta, StoryObj } from "@storybook/react-vite";

import { Wave } from "./Wave";

/**
 * Komponenten er ikke en del av seneste iterasjon av desingsystemet, og
 * vil derfor mest sannsynlig bli fjernet i fremtiden.
 * Å ta denne komponenten i bruk i nye prosjekter anbefales ikke.
 */
const meta = {
  title: "Deprecated/Wave",
  component: Wave,
  parameters: {
    a11y: {
      disable: true,
    },
  },
  tags: ["deprecated"],
} as Meta<typeof Wave>;

export default meta;

export const Default: StoryObj<typeof Wave> = {};
