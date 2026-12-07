import type { Meta, StoryObj } from "@storybook/react-vite";

import { Description } from "./Description";

const meta = {
  title: "Deprecated/Typography/Description",
  component: Description,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id:9148%3A5928",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof Description>;

export default meta;
type Story = StoryObj<typeof meta>;

const fakeHeading =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

export const Base: Story = {
  args: {
    children: fakeHeading,
  },
};
