import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderSmall, ReportSmall } from "@fdir-react/icons";

import { SelectListSingle } from "./SelectListSingle";

const meta = {
  title: "Inputs/SelectListSingle",
  component: SelectListSingle,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19287%3A13509&mode=dev",
    },
  },
} satisfies Meta<typeof SelectListSingle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { value: "item_0", label: "List option disabled", icon: ReportSmall, disabled: true },
      { value: "item_1", label: "List option", icon: ReportSmall },
      { value: "item_2", label: "List option", icon: ReportSmall },
      { value: "item_3", label: "List option" },
      { value: "item_4", label: "List option", icon: OrderSmall },
      { value: "item_5", label: "List option", icon: ReportSmall },
      { value: "item_6", label: "List option no icon" },
    ],
  },
};
