import type { Meta, StoryObj } from "@storybook/react-vite";

import { PencilEditButton } from "./PencilEditButton";

const meta: Meta = {
  component: PencilEditButton,
  title: "Deprecated/Pencil edit button",
  tags: ["deprecated"],
};

export default meta;

type Story = StoryObj<typeof PencilEditButton>;

export const Default: Story = {
  args: {
    label: "Rediger",
  },
  argTypes: {
    onClick: { action: "onClick" },
  },
};
