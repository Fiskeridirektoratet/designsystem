import { useState } from "react";

import type { StoryObj } from "@storybook/react-vite";

import { expect, within, fn } from "storybook/test";

import type { SelectOneOption } from "./SelectOne";

import { SelectOne } from "./SelectOne";

export default {
  title: "Inputs/SelectOne",
  component: SelectOne,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=21192-11705&t=MQvTZg0gpvnwlffs-4",
    },
  },
};

export const Default: StoryObj<typeof SelectOne> = {
  args: {
    options: [
      { value: "1", label: "Ja" },
      { value: "2", label: "Nei" },
      { value: "3", label: "Ukjent", disabled: true },
      { value: "4", label: "Another one" },
    ],
    name: "one",
    onBlur: fn(),
    onChange: fn(),
    onInitCallback: fn(),
    error: false,
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio: HTMLInputElement = canvas.getByRole("radio", { name: "Ja" });
    const rect = radio.getBoundingClientRect();
    // Check accessibility
    await expect(rect.width).toBeGreaterThan(0);
    await expect(rect.height).toBeGreaterThan(0);
  },
};

export const Controlled = {
  args: {
    ...Default.args,
    defaultValue: "2",
  },
  render: (args: { options: SelectOneOption[] }) => {
    const [val, setVal] = useState<string | null>(null);
    const options = args?.options ?? [];

    return (
      <>
        <button
          onClick={() => {
            setVal(null);
          }}
        >
          reset
        </button>

        <p>Er komponenten kontrollert?</p>
        <SelectOne
          name="controlledSelectOne"
          options={options}
          controlledValue={val}
          onChange={(e) => {
            setVal(e.target.value);
          }}
        />
      </>
    );
  },
};
