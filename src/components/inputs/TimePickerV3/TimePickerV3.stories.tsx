import type { Meta, StoryObj } from "@storybook/react-vite";

import { TimePickerV3 } from "./TimePickerV3";

const meta = {
  title: "Inputs/TimePickerV3",
  component: TimePickerV3,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19287%3A13505&t=srzL8QF14rX4Cs3R-4",
    },
  },
  args: {
    label: "Label",
  },
} satisfies Meta<typeof TimePickerV3>;

export default meta;

type Story = StoryObj<typeof TimePickerV3>;

export const Default: Story = {};
