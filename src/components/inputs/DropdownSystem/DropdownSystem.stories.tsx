import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderSmall, ReportSmall } from "@fdir-react/components/assets/icons/base";

import { DropdownSystem } from "./DropdownSystem.tsx";

const meta = {
  title: "Inputs/DropdownSystem",
  component: DropdownSystem,
  parameters: {
    docs: {
      story: {
        height: "400px",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=36215-32042",
    },
  },
  tags: ["experimental"],
} satisfies Meta<typeof DropdownSystem>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { value: "item_0", label: "List option", icon: ReportSmall },
  { value: "item_1", label: "List option", icon: ReportSmall },
  { value: "item_2", label: "List option disabled", icon: ReportSmall, disabled: true },
  { value: "item_3", label: "List option" },
  { value: "item_4", label: "List option", icon: OrderSmall },
  { value: "item_5", label: "List option", icon: ReportSmall },
  { value: "item_6", label: "List option no icon" },
];

export const Default: Story = {
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {
    anchorList: "right",
    multiSelect: false,
    disabled: false,
    label: "Filter",
    iconLeft: false,
    items,
  },
};
