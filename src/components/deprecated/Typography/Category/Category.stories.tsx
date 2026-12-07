import type { Meta, StoryObj } from "@storybook/react-vite";

import { Category } from "./Category";

const meta = {
  title: "Deprecated/Typography/Category",
  component: Category,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id:9148%3A5928",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof Category>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    children: "Category",
  },
};
