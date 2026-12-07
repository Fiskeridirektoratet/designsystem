import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusV2 } from "./StatusV2";

const meta = {
  title: "Data Presentation/StatusV2",
  component: StatusV2,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32534&m=dev",
    },
  },
} satisfies Meta<typeof StatusV2>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Label",
    content: "Content",
    type: "info",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32534&m=dev",
    },
  },
};
