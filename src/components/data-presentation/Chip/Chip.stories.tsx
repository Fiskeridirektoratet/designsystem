import type { Meta, StoryObj } from "@storybook/react-vite";

import { Chip } from "./Chip";

const meta: Meta<typeof Chip> = {
  title: "Data Presentation/Chip",
  component: Chip,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=12477-4151&m=dev",
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: "Øygarden",
    type: "toggle",
    done: false,
    disable: false,
  },
};
