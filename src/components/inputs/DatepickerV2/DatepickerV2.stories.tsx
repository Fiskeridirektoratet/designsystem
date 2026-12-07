import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import type { DatepickerV2Props } from "./DatepickerV2";

import { DatepickerV2 } from "./DatepickerV2";

const meta: Meta<typeof DatepickerV2> = {
  title: "Inputs/DatepickerV2",
  component: DatepickerV2,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20992-9970&t=MQvTZg0gpvnwlffs-4",
    },
    a11y: {
      disable: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof DatepickerV2>;

const defaultArgs = {
  id: "date-picker-9000-1",
  name: "Datovelger for hendelse",
  label: "Velg dato for hendelse",
  min: (() => {
    // 30 days ago
    const date = new Date();
    date.setDate(date.getDate() - 30);
    date.setHours(0, 0, 0); // New Date sets hours to current
    return date;
  })(),
  max: (() => {
    // Today next year
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    date.setHours(0, 0, 0); // New date sets hours to current
    return date;
  })(),
  disabled: false,
};

const defaultRender = (args: DatepickerV2Props) => {
  const { id, name, label, min, max, disabled } = args;
  const [value, setValue] = React.useState<Date | undefined>(new Date());

  return (
    <DatepickerV2
      id={id}
      name={name}
      label={label}
      min={min}
      max={max}
      value={value}
      setValue={setValue}
      disabled={disabled}
    />
  );
};

export const Default: Story = {
  args: { ...defaultArgs },
  render: (args: DatepickerV2Props) => defaultRender(args),
};
