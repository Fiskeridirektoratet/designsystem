import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActionPill } from "./ActionPill";

const meta = {
  title: "Deprecated/Action pill",
  component: ActionPill,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19796%3A11903&t=vifP3kDyYGjvN8TV-4",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof ActionPill>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * `Deprecated`
 * Vil bli erstattet av det nye komponentet `Chip`
 */
export const Default: Story = {
  args: {
    text: "Handling kreves",
    done: false,
  },
};

export const PillForActionsDone: Story = {
  args: {
    text: "Handling utført",
    done: true,
  },
};
