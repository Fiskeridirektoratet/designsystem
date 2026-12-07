import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox } from "@fdir-react/components/inputs";

const meta: Meta = {
  component: Checkbox,
  title: "Inputs/Checkbox",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=7664-8&t=ZpePEnNEj3XnE2zJ-4",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    id: "default-checkbox",
    singleMode: true,
  },
};
