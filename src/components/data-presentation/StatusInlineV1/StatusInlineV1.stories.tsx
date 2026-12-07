import type { Meta, StoryObj } from "@storybook/react-vite";

import type { StatusInlineProps } from "./StatusInlineV1";

import { StatusInlineV1 } from "./StatusInlineV1";

const meta = {
  title: "Data Presentation/StatusInlineV1",
  component: StatusInlineV1,
  render: (args: StatusInlineProps) => <StatusInlineV1 {...args} />,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4608&m=dev",
    },
  },
} satisfies Meta<typeof StatusInlineV1>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    color: "blue",
    content: "Super status",
  },
  parameters: {
    docs: {
      story: { inline: true },
      canvas: { sourceState: "shown" },
    },
    controls: {
      include: ["color", "content", "iconPosition"],
    },
  },
};
