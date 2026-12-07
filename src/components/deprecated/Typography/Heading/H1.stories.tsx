import type { Meta, StoryObj } from "@storybook/react-vite";

import { H1 } from "./Heading";

const meta = {
  title: "Deprecated/Typography/H1",
  component: H1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id:9148%3A5928",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof H1>;

export default meta;
type Story = StoryObj<typeof meta>;

const fakeHeading =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

export const Base: Story = {
  args: {
    children: fakeHeading,
  },
};
