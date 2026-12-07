import type { Meta, StoryObj } from "@storybook/react-vite";

import { Select } from "./Select.tsx";

const meta = {
  title: "Inputs/Select",
  component: Select,
  parameters: {
    docs: {
      story: {
        height: "300px",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=19287%3A13504&t=srzL8QF14rX4Cs3R-4",
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const selectOptions = [
  { label: "Verdi 1", value: "1" },
  { label: "Verdi 2", value: "2" },
  { label: "Verdi 3", value: "3" },
  { label: "Verdi 4", value: "4", disabled: true },
];

export const Default: Story = {
  args: {
    disabled: false,
    label: "Velg listeelement",
    items: selectOptions,
    initialSelectedItem: selectOptions[0].value,
  },
};
