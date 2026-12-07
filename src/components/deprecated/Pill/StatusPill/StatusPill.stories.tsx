import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusPill } from "./StatusPill";

const meta = {
  title: "Deprecated/Status pill",
  component: StatusPill,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19796%3A11903&t=vifP3kDyYGjvN8TV-4",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof StatusPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    color: "blue",
    content: "Meget god",
  },
  parameters: {
    docs: {
      story: { inline: true },
      canvas: { sourceState: "shown" },
    },
  },
};
